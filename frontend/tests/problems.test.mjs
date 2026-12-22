import test from "node:test";
import assert from "node:assert/strict";
import { bank } from "../arena/cases.mjs";
import { grade } from "../arena/judge.mjs";
import * as guest from "../js/guest.js";
import { starter } from "../js/starter.js";

const referenceSolutions = {
  "two-sum": `function solve(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
      const need = target - nums[i];
      if (seen.has(need)) return [seen.get(need), i];
      seen.set(nums[i], i);
    }
  }`,
  "mirror-check": `function solve(word) {
    for (let l = 0, r = word.length - 1; l < r; l++, r--) {
      if (word[l] !== word[r]) return false;
    }
    return true;
  }`,
  "coin-change": `function solve(coins, amount) {
    const dp = Array(amount + 1).fill(amount + 1);
    dp[0] = 0;
    for (let a = 1; a <= amount; a++) {
      for (const c of coins) if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
    }
    return dp[amount] > amount ? -1 : dp[amount];
  }`,
  "minimum-window": `function solve(text, pattern) {
    const need = new Map();
    for (const ch of pattern) need.set(ch, (need.get(ch) || 0) + 1);
    let missing = pattern.length, l = 0, bestStart = 0, bestLen = Infinity;
    for (let r = 0; r < text.length; r++) {
      const ch = text[r];
      if (need.has(ch)) {
        if (need.get(ch) > 0) missing--;
        need.set(ch, need.get(ch) - 1);
      }
      while (missing === 0) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }
        const left = text[l++];
        if (need.has(left)) {
          need.set(left, need.get(left) + 1);
          if (need.get(left) > 0) missing++;
        }
      }
    }
    return bestLen === Infinity ? "" : text.slice(bestStart, bestStart + bestLen);
  }`,
  "path-exists": `function solve(n, edges, start, end) {
    if (start === end) return true;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
    const seen = new Set([start]), q = [start];
    while (q.length) {
      const cur = q.shift();
      for (const nxt of adj[cur]) {
        if (nxt === end) return true;
        if (!seen.has(nxt)) { seen.add(nxt); q.push(nxt); }
      }
    }
    return false;
  }`,
  "tree-depth": `function solve(tree) {
    if (!tree) return 0;
    return 1 + Math.max(solve(tree[1] || null), solve(tree[2] || null));
  }`,
  "peak-profit": `function solve(prices) {
    let min = Infinity, best = 0;
    for (const p of prices) {
      if (p < min) min = p;
      else if (p - min > best) best = p - min;
    }
    return best;
  }`,
  "step-ways": `function solve(steps) {
    let a = 1, b = 1;
    for (let i = 2; i <= steps; i++) [a, b] = [b, a + b];
    return b;
  }`,
  "bracket-balance": `function solve(text) {
    const match = { ")": "(", "]": "[", "}": "{" }, stack = [];
    for (const ch of text) {
      if ("([{".includes(ch)) stack.push(ch);
      else if (stack.pop() !== match[ch]) return false;
    }
    return stack.length === 0;
  }`,
  "first-unique": `function solve(word) {
    const freq = new Map();
    for (const ch of word) freq.set(ch, (freq.get(ch) || 0) + 1);
    for (let i = 0; i < word.length; i++) if (freq.get(word[i]) === 1) return i;
    return -1;
  }`,
  "missing-badge": `function solve(nums) {
    let x = nums.length;
    for (let i = 0; i < nums.length; i++) x ^= i ^ nums[i];
    return x;
  }`,
  "majority-vote": `function solve(nums) {
    let cand = 0, count = 0;
    for (const n of nums) {
      if (count === 0) cand = n;
      count += n === cand ? 1 : -1;
    }
    return cand;
  }`,
  "binary-locate": `function solve(nums, target) {
    let l = 0, r = nums.length - 1;
    while (l <= r) {
      const m = (l + r) >> 1;
      if (nums[m] === target) return m;
      if (nums[m] < target) l = m + 1;
      else r = m - 1;
    }
    return -1;
  }`,
  "anagram-pair": `function solve(first, second) {
    if (first.length !== second.length) return false;
    const freq = new Map();
    for (const ch of first) freq.set(ch, (freq.get(ch) || 0) + 1);
    for (const ch of second) {
      const v = freq.get(ch) || 0;
      if (!v) return false;
      freq.set(ch, v - 1);
    }
    return true;
  }`,
  "max-streak": `function solve(nums) {
    let cur = nums[0], best = nums[0];
    for (let i = 1; i < nums.length; i++) {
      cur = Math.max(nums[i], cur + nums[i]);
      best = Math.max(best, cur);
    }
    return best;
  }`,
  "robber-line": `function solve(houses) {
    let prev2 = 0, prev1 = 0;
    for (const h of houses) {
      const nxt = Math.max(prev1, prev2 + h);
      prev2 = prev1;
      prev1 = nxt;
    }
    return prev1;
  }`,
  "jump-reach": `function solve(jumps) {
    let reach = 0;
    for (let i = 0; i < jumps.length; i++) {
      if (i > reach) return false;
      reach = Math.max(reach, i + jumps[i]);
    }
    return true;
  }`,
  "unique-span": `function solve(text) {
    const seen = new Map();
    let l = 0, best = 0;
    for (let r = 0; r < text.length; r++) {
      if (seen.has(text[r])) l = Math.max(l, seen.get(text[r]) + 1);
      seen.set(text[r], r);
      best = Math.max(best, r - l + 1);
    }
    return best;
  }`,
  "top-k-pair": `function solve(nums, k) {
    let sum = 0;
    for (let i = 0; i < k; i++) sum += nums[i];
    let best = sum, start = 0;
    for (let i = k; i < nums.length; i++) {
      sum += nums[i] - nums[i - k];
      if (sum > best) { best = sum; start = i - k + 1; }
    }
    return [start, start + k - 1];
  }`,
  "kth-largest": `function solve(nums, k) {
    return nums.slice().sort((a, b) => b - a)[k - 1];
  }`,
  "reach-count": `function solve(n, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
    const seen = new Set();
    let count = 0;
    for (let i = 0; i < n; i++) {
      if (seen.has(i)) continue;
      count++;
      const q = [i];
      seen.add(i);
      while (q.length) {
        const cur = q.shift();
        for (const nxt of adj[cur]) if (!seen.has(nxt)) { seen.add(nxt); q.push(nxt); }
      }
    }
    return count;
  }`,
  "cycle-check": `function solve(n, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
    const seen = new Set();
    for (let i = 0; i < n; i++) {
      if (seen.has(i)) continue;
      const q = [[i, -1]];
      seen.add(i);
      while (q.length) {
        const [cur, par] = q.shift();
        for (const nxt of adj[cur]) {
          if (!seen.has(nxt)) { seen.add(nxt); q.push([nxt, cur]); }
          else if (nxt !== par) return true;
        }
      }
    }
    return false;
  }`,
  "tree-sum": `function solve(tree) {
    if (!tree) return 0;
    return tree[0] + solve(tree[1] || null) + solve(tree[2] || null);
  }`,
  "edit-steps": `function solve(source, target) {
    const m = source.length, n = target.length;
    let dp = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const next = [i];
      for (let j = 1; j <= n; j++) {
        next[j] = source[i - 1] === target[j - 1]
          ? dp[j - 1]
          : 1 + Math.min(dp[j - 1], dp[j], next[j - 1]);
      }
      dp = next;
    }
    return dp[n];
  }`,
  "trap-rain": `function solve(heights) {
    let l = 0, r = heights.length - 1, lMax = 0, rMax = 0, water = 0;
    while (l < r) {
      if (heights[l] <= heights[r]) {
        lMax = Math.max(lMax, heights[l]);
        water += lMax - heights[l++];
      } else {
        rMax = Math.max(rMax, heights[r]);
        water += rMax - heights[r--];
      }
    }
    return water;
  }`,
};

test("all 25 problems have guest metadata, 5-language starters, and passing reference solutions", async () => {
  const slugs = Object.keys(bank);
  assert.equal(slugs.length, 25);
  const catalog = await guest.listProblems();
  assert.equal(catalog.length, 25);
  for (const slug of slugs) {
    assert.ok(catalog.some((p) => p.slug === slug), `missing guest problem ${slug}`);
    for (const lang of ["JS", "PYTHON", "JAVA", "CPP", "C"]) {
      assert.ok(starter(slug, lang).includes("solve"), `missing starter for ${slug} ${lang}`);
    }
    const result = grade(slug, referenceSolutions[slug]);
    assert.equal(result.verdict, "ACCEPTED", `${slug} failed: ${JSON.stringify(result)}`);
    assert.equal(result.passed, result.total, `${slug} partial pass`);
  }
});
