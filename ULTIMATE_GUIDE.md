# 🚀 LinkedIn Job Scraper: Ultimate API Guide

This document provides a comprehensive, high-quality guide for all API endpoints and query parameters. Use this to build your mobile app logic.

---

## 📍 Base Endpoint
**URL:** `http://localhost:3000/api/v1/jobs/search`  
**Method:** `GET` or `POST`

---

## 🛠 Search Parameters (Query Strings)

### 1. Primary Filters
| Parameter | Importance | Description | Example |
| :--- | :--- | :--- | :--- |
| `searchTerm` | **Required** | Job title, skill, or keyword | `React`, `Backend Engineer` |
| `location` | Optional | City, Country, or "Remote" | `Chennai`, `Bangalore`, `Remote` |
| `resultsWanted`| Optional | Limit the number of jobs | `10`, `50` (Default: 25) |

### 2. Job Type (`jobType`)
Use these specific values to filter the type of employment.

| Value | Description |
| :--- | :--- |
| `fulltime` | Standard 40h/week role |
| `parttime` | Less than 40h/week |
| `contract` | Fixed-term or Freelance |
| `internship`| For students/recent grads |
| `temporary` | Short-term staffing |
| `volunteer` | Unpaid support roles |

### 3. Experience Level (`jobLevel`) 🆕
Use these values to target specific career stages (Great for Freshers!).

| Value | LinkedIn Equivalent | Best For |
| :--- | :--- | :--- |
| `internship` | Internship | Students |
| `entry_level` | **Entry Level** | **Freshers** |
| `associate` | Associate | 2-3 years exp |
| `mid_senior` | Mid-Senior | 5+ years exp |
| `director` | Director | Leaders |
| `executive` | Executive | C-Suite |

### 4. Advanced Timing & Remote
| Parameter | Value | Description |
| :--- | :--- | :--- |
| `hoursOld` | `Number` | Only jobs from the last N hours (e.g., `24`, `168`) |
| `isRemote` | `true` / `false` | Strictly only remote/WFH roles |
| `fetchDescription`| `true` / `false` | Fetch full HTML body (Slows down API) |

---

## 📋 Example Scenarios (Copy-Paste)

### A. Freshers Looking for Full-Time (Chennai)
Finds full-time jobs specifically tagged for Entry Level candidates.
```text
http://localhost:3000/api/v1/jobs/search?searchTerm=React&location=Chennai&jobType=fulltime&jobLevel=entry_level
```

### B. Newest Remote Jobs (Last 24 Hours)
Finds the absolute latest remote opportunities for Node.js.
```text
http://localhost:3000/api/v1/jobs/search?searchTerm=Node.js&isRemote=true&hoursOld=24
```

### C. Internship Search
Finds React internships in Bangalore.
```text
http://localhost:3000/api/v1/jobs/search?searchTerm=React&location=Bangalore&jobType=internship
```

---

## ⚡ Caching Intelligence
*   **Search Speed:** First time: ~3-5s. Second time: **~10ms**.
*   **Unique Keys:** The cache is smart. Searching for `React` vs `React&location=Chennai` creates different cache entries.
*   **Validity:** Search results stay in memory for **10 minutes**.

---

## 📲 Handling in Mobile App
1.  **Lazy Loading:** Set `resultsWanted=10` for fast initial load.
2.  **Versioning:** Always use `/v1/` to ensure your app doesn't break if the API updates.
3.  **Loading States:** Show a shimmer or spinner for the first call (Scraping), but the second call will feel instant.

---
*Created for your Backend-Job Scraper Project*
