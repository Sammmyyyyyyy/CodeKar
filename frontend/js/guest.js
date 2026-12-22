// Guest sessions use only browser memory.

export let username = "";
const problems = [
    {
        "title": "Two Sum",
        "slug": "two-sum",
        "difficulty": "EASY",
        "statement": "Given an integer array and a target, return the zero-based indices of two distinct entries that sum to the target. There is exactly one solution.\n\nExample\n[2, 7, 11, 15], target 9\nOutput: [0, 1]",
        "timeLimitMs": 1000,
        "memoryLimitMb": 128
    },
    {
        "title": "Mirror Check",
        "slug": "mirror-check",
        "difficulty": "EASY",
        "statement": "Return true if a nonempty lowercase word reads the same in both directions.\n\nExample\nlevel → true\ncode → false",
        "timeLimitMs": 1000,
        "memoryLimitMb": 128
    },
    {
        "title": "Coin Change",
        "slug": "coin-change",
        "difficulty": "MEDIUM",
        "statement": "Find the fewest coins needed to reach an amount using positive denominations. Reuse is allowed. Return -1 if impossible.\n\nExample\n[1, 2, 5], amount 11 → 3",
        "timeLimitMs": 1000,
        "memoryLimitMb": 128
    },
    {
        "title": "Minimum Window",
        "slug": "minimum-window",
        "difficulty": "HARD",
        "statement": "Return the shortest substring containing every character of a second string, including repeats. Choose the earliest match on ties or an empty string if no match exists.\n\nExample\nADOBECODEBANC, ABC → BANC",
        "timeLimitMs": 1000,
        "memoryLimitMb": 128
    },
    {slug:"path-exists",title:"Path Exists",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Given n vertices numbered from 0 and undirected edge pairs, return whether start can reach end. A vertex can reach itself."},
    {slug:"tree-depth",title:"Tree Depth",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the maximum number of nodes along a root-to-leaf path. A tree is null or [value, left, right]. Missing children are empty."},
    {slug:"peak-profit",title:"Peak Profit",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Given daily prices in order, return the largest profit from buying on one day and selling on a later day, or 0 if no profit is possible."},
    {slug:"step-ways",title:"Step Ways",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n."},
    {slug:"bracket-balance",title:"Bracket Balance",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return true if a string of (), [], and {} brackets opens and closes in a valid nested order."},
    {slug:"first-unique",title:"First Unique",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the zero-based index of the first character in a lowercase word that appears only once, or -1 if none exists."},
    {slug:"missing-badge",title:"Missing Badge",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"An array holds distinct integers from 0 to n with one number omitted. Return the missing number."},
    {slug:"majority-vote",title:"Majority Vote",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the value that appears strictly more than half the time in a non-empty integer array."},
    {slug:"binary-locate",title:"Binary Locate",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Given a sorted ascending integer array and a target, return the zero-based index of target or -1 if absent."},
    {slug:"anagram-pair",title:"Anagram Pair",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return true if two lowercase strings contain the exact same characters with the same frequencies."},
    {slug:"max-streak",title:"Max Streak",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the largest possible sum of a non-empty contiguous subarray."},
    {slug:"robber-line",title:"Robber Line",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Pick a subset of non-negative house values with no two adjacent houses chosen, maximizing the total."},
    {slug:"jump-reach",title:"Jump Reach",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Each entry gives the maximum forward jump from that index. Starting at index 0, return whether you can reach the final index."},
    {slug:"unique-span",title:"Unique Span",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the length of the longest contiguous substring that has no repeated characters."},
    {slug:"top-k-pair",title:"Top K Pair",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the [start, end] inclusive indices of the contiguous length-k subarray with the largest sum (earliest on ties)."},
    {slug:"kth-largest",title:"Kth Largest",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the k-th largest element in an integer array (1-indexed, counting duplicates)."},
    {slug:"reach-count",title:"Reach Count",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Given n vertices numbered 0..n-1 and undirected edges, return the number of connected components."},
    {slug:"cycle-check",title:"Cycle Check",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Given n vertices numbered 0..n-1 and undirected simple edges, return true if the graph contains any cycle."},
    {slug:"tree-sum",title:"Tree Sum",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the sum of all node values in a binary tree. A tree is null or [value, left, right]."},
    {slug:"edit-steps",title:"Edit Steps",difficulty:"HARD",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the minimum number of single-character insertions, deletions, or replacements needed to turn source into target."},
    {slug:"trap-rain",title:"Trap Rain",difficulty:"HARD",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Given non-negative bar heights of width 1, return the total units of water trapped between the bars."}
];
let submissions = [];
export function startGuest() {
    username = "Guest";
    seed();
    add("mirror-check", "PYTHON", 'def solve(word):\n    return word == word[::-1]', true);
    add("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, true);
}
function add(problemSlug, language, code, sample = false) {
    submissions.unshift({id: submissions.length + 1, problemSlug, language, code,
        verdict: sample ? "SAMPLE" : "GUEST", createdAt: sample ? null : new Date().toISOString()});
}
export const listProblems = async () => problems;
export const validSlug = slug => problems.some(p => p.slug === slug);
export async function problem(slug) {
    const item = problems.find(p => p.slug === slug);
    if (!item) throw Error("This problem is unavailable in guest mode.");
    return item;
}
export async function submit(slug, language, code,verdict="GUEST") {
    await problem(slug);
    add(slug, language, code);
    submissions[0].verdict=verdict;
}
export const history = async () => submissions.slice();
export const submission = async id => submissions.find(item => item.id === id);
export const checkExpiry = () => {};
export const logout = async () => {};
export function clearSession() {
    username = "";
    submissions = [];
    rooms.clear();stats=null;
}

// Guest activity never leaves the tab. Scores illustrate the UI, never evaluate source.
let stats;
const rooms=new Map();
const hints=[
  "Store earlier values in a map and look up the complement.",
  "Compare characters from opposite ends.",
  "Build answers from amount zero up.",
  "Shrink the window once every required character is present.",
  "Mark visited vertices before adding their neighbors.",
  "Take the larger subtree depth and add one.",
  "Track the lowest price seen so far as you scan forward.",
  "Each step count is the sum of the previous two.",
  "Push opening brackets on a stack and match on close.",
  "Count character frequencies first, then scan left to right.",
  "XOR or sum all indices 0..n against the array values.",
  "Keep a candidate and cancel out differing values.",
  "Halve the search interval by comparing the midpoint to target.",
  "Count the 26 letter frequencies in both strings.",
  "Reset the running sum when it drops below the current value.",
  "At each house, choose between skipping or adding to two steps back.",
  "Track the farthest index reachable as you walk left to right.",
  "Advance the left pointer past the previous occurrence of a repeat.",
  "Slide a fixed window of size k by adding the next and dropping the oldest.",
  "Partition or sort descending to pick index k - 1.",
  "Run BFS or union-find from each unvisited vertex.",
  "In DFS, seeing an already-visited neighbor other than parent means a cycle.",
  "Add the root value to the sums of its left and right subtrees.",
  "Use a 2D DP table over prefixes of source and target.",
  "Water above each bar is bounded by the shorter of the left and right peaks."
];
function seed(){
    rooms.clear();
    const attempts=[0,1,2,0,3,1,2,0,1,2,1,0,3,1].map((p,i)=>({
        slug:problems[p].slug,seconds:180+i*34,at:Date.now()-(13-i)*86400000,
        verdict:p===3||i%4===0?"WRONG_ANSWER":"ACCEPTED"
    }));
    stats={custom:{},sample:true,name:"Guest",wins:5,cups:1,attempts,
        ranking:[{name:"Akira",wins:12},{name:"Mika",wins:9},{name:"Guest",wins:5},{name:"Kai",wins:3}]};
}
function round(room,players,slug){
    room.rounds.push(Array.from({length:players.length/2},(_,i)=>{
        const pair=players.slice(i*2,i*2+2);
        return {players:pair,seat:i?-1:0,slug,end:Date.now()+room.duration,
            scores:i?[4,2]:[0,2],tries:i?[2,1]:[0,1],winner:i?pair[0]:null,
            finished:!!i,messages:i?[]:[{from:pair[1],text:"Need a hint? Just ask."}]};
    }));
}
function finish(room,win){
    const matches=room.rounds.at(-1),m=matches[0];
    m.finished=true;
    m.winner=m.players[win?0:1];
    if(win&&matches.length>1){
        const next=(problems.findIndex(p=>p.slug===m.slug)+1)%problems.length;
        round(room,matches.map(r=>r.winner),problems[next].slug);
    }else{
        room.finished=true;
        room.champion=win?"Guest":m.winner;
        if(win){
            stats.wins++;
            if(room.size>2)stats.cups++;
            stats.ranking.find(r=>r.name==="Guest").wins++;
            stats.ranking.sort((a,b)=>b.wins-a.wins);
        }
    }
}
export function arena(q){
    if(q.action==="stats")return {...structuredClone(stats),custom:stats.custom};
    let room=rooms.get(q.room);
    if(q.action==="join"&&!room&&q.room!=="CAFE2026")throw Error("Use CAFE2026 for a sample room.");
    if(["create","event"].includes(q.action)||(q.action==="join"&&!room)){
        const size=q.size||(q.series==="monthly"?8:q.series==="weekly"?4:2);
        const players=["Guest","Akira","Mika","Kai","Ren","Aya","Rio","Yuki"].slice(0,size);
        const code=q.room||crypto.randomUUID().slice(0,8).toUpperCase();
        room={sample:true,size,code,players,title:q.title||(size===2?"Rooftop duel":"Midnight cup"),
            rounds:[],duration:(q.minutes||15)*60000};
        round(room,players,q.slug||"mirror-check");
        rooms.set(code,room);
    }
    if(room&&!room.finished&&Date.now()>=room.rounds.at(-1)[0].end)finish(room,false);
    if(q.action==="attempt"){
        const result={verdict:"SIMULATED",passed:4,total:4};
        if(room){
            const m=room.rounds.at(-1)[0];
            if(room.finished||q.round!==room.rounds.length-1||q.slug!==m.slug)throw Error("Round ended. Open the bracket.");
            m.tries[0]++;m.scores[0]=4;
            finish(room,true);
        }
        stats.attempts.push({slug:q.slug,at:Date.now(),seconds:q.seconds,verdict:"SAVED"});
        return result;
    }
    if(!room)throw Error("Guest room expired.");
    if(q.action==="chat"){
        const match=room.rounds[q.round][0];
        match.messages.push({from:"Guest",text:q.text,help:q.help},{from:match.players[1],
            text:q.help?hints[problems.findIndex(p=>p.slug===match.slug)]:"Try walking through the example with that approach."});
    }
    return structuredClone({...room,now:Date.now()});
}