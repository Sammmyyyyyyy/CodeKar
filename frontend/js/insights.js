// Sample records for the landing page, independent of user activity.
const topics = [
    { name: "Arrays", solved: 18, attempts: 20, problem: "Product of Array Except Self", tip: "Build running products from the left and right. Can you avoid division?" },
    { name: "Strings", solved: 12, attempts: 15, problem: "Longest Substring Without Repeating Characters", tip: "Slide the left edge of your window past the last duplicate." },
    { name: "Trees", solved: 9, attempts: 15, problem: "Binary Tree Level Order Traversal", tip: "Use a queue. Save its size before processing each level." },
    { name: "Graphs", solved: 4, attempts: 10, problem: "Number of Islands", tip: "Try a flood fill. Mark each cell as visited before exploring its neighbors." }
];

const topicList = document.getElementById("topics");
const solveRate = topic => topic.solved / topic.attempts;

function selectTopic(topic) {
    for (const button of topicList.children) {
        button.setAttribute("aria-pressed", button.dataset.topic === topic.name);
    }
    document.getElementById("suggested").textContent = topic.name + " · " + topic.problem;
    document.getElementById("tip").textContent = topic.tip;
}

for (const topic of topics) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.topic = topic.name;
    button.textContent = topic.name;
    const percent = Math.round(solveRate(topic) * 100) + "%";
    button.style.setProperty("--rate", percent);
    const score = document.createElement("span");
    score.textContent = topic.solved + "/" + topic.attempts + " · " + percent;
    button.append(score);
    button.addEventListener("click", () => selectTopic(topic));
    topicList.append(button);
}

// Start with the topic that has the lowest solve rate.
selectTopic(topics.reduce((a, b) => solveRate(a) < solveRate(b) ? a : b));
