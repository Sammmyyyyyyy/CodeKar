// The bearer token stays in this tab's memory. Never put it in a URL or local storage.
let token = "";
export let username = "";
export function clearSession() {
    token = "";
    username = "";
}
async function request(path, body, authenticated = true) {
    const bearer = token;
    const headers = {Accept: "application/json, text/plain"};
    if (authenticated) {
        if (!bearer) throw Error("Log in to continue.");
        headers.Authorization = "Bearer " + bearer;
    }
    if (body) headers["Content-Type"] = "application/json";
    let response;
    try {
        response = await fetch("/api/" + path, {
            method: body ? "POST" : "GET", body: JSON.stringify(body), headers,
            cache: "no-store", redirect: "error", credentials: "omit", signal: AbortSignal.timeout(15000)
        });
    } catch {
        throw Error("Could not reach CodeKar. Check your connection and try again.");
    }
    if (authenticated && bearer !== token) throw Error("Session changed.");
    if (!response.ok) {
        if (authenticated && response.status === 401) {
            clearSession();
            window.dispatchEvent(new Event("signed-out"));
        }
        const message = {400:"Check the fields and try again.",401:authenticated?"Please sign in again.":"Incorrect username or password.",
            403:"Access denied.",404:"This item is no longer available.",409:"That username or email is already registered.",
            429:"Too many attempts. Please wait before retrying."};
        throw Error(message[response.status] || "The server could not complete this request.");
    }
    if (response.status===204 || path==="auth/logout") return;
    if (!response.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
    return response.json();
}
export async function login(usernameInput,password){
    const result = await request("auth/login",{username:usernameInput,password},false);
    if(!result?.token || !result.username) throw Error("Incomplete login response.");
    token=result.token;
    username=result.username;
}
export const register = data => request("auth/register",data,false);
export const logout = () => request("auth/logout",{});
export const listProblems = () => request("problems");
export const history = () => request("users/me/submissions");
export function submission(id) {
    if(!Number.isSafeInteger(id) || id<1) throw Error("Invalid submission.");
    return request("submissions/"+id);
}
export function validSlug(value) {
    return typeof value==="string" && /^[a-z0-9-]{1,220}$/i.test(value);
}
export function problem(slug) {
    if(!validSlug(slug))throw Error("Invalid problem link.");
    return request("problems/"+slug);
}
// Samyak's create endpoint returns the source and language, not a verdict or ID.
export async function submit(slug,language,code){
    if(!validSlug(slug)) throw Error("Invalid problem.");
    await request("problems/"+slug+"/submissions",{language,code});
}
