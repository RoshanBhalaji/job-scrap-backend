# LinkedIn Job Scraper API - Comprehensive Guide

This guide details every available query parameter (`?param=value`) for the `/api/v1/jobs/search` endpoint.

---

## 1. `searchTerm` (Required)
The main job title, keyword, skill, or company name you are looking for.

*   **Example:** `searchTerm=React+Developer`
*   **Example:** `searchTerm=Google`
*   **Example:** `searchTerm=Front+End`

---

## 2. `location`
The geographic area to search within. Can be a city, state, country, or "Remote".

*   **Default:** Worldwide (if omitted)
*   **Example:** `location=Chennai`
*   **Example:** `location=United+States`
*   **Example:** `location=Remote`

---

## 3. `jobType`
Filter by the type of employment contract.

| Value | Description |
|-------|-------------|
| `fulltime` | Full-time employment (40+ hours) |
| `parttime` | Part-time employment (<40 hours) |
| `contract` | Fixed-term contract work |
| `temporary` | Short-term temporary work |
| `internship` | Student or early-career internship |
| `volunteer` | Unpaid volunteer work |

*   **Example:** `jobType=fulltime`
*   **Example:** `jobType=internship`

---

## 4. `isRemote`
Filter specifically for "Remote" (Work from Home) jobs.

*   **Type:** `boolean` (`true` / `false`)
*   **Default:** `false`
*   **Example:** `isRemote=true` (Only shows remote jobs)

---

## 5. `resultsWanted`
The maximum number of job listings to return.

*   **Type:** `number`
*   **Default:** `25`
*   **Max Recommended:** `50` (Higher numbers increase scraping time and risk of bans)
*   **Example:** `resultsWanted=10` (Fastest)
*   **Example:** `resultsWanted=50` (More comprehensive)

---

## 6. `hoursOld`
Filter jobs posted within the last `N` hours. Useful for "Newest Jobs" alerts.

*   **Type:** `number`
*   **Example:** `hoursOld=24` (Jobs posted in the last 1 day)
*   **Example:** `hoursOld=168` (Jobs posted in the last 1 week)

---

## 7. `fetchDescription`
Whether to fetch the **full HTML description** and **apply link** for *every single job* in the list.

*   **Type:** `boolean` (`true` / `false`)
*   **Default:** `false` (Result only includes Title, Company, Location, Date)
*   **Warning:** Setting this to `true` makes the request **much slower** because the scraper has to visit each job page individually.
*   **Example:** `fetchDescription=true`

---

## 8. `distance`
The radius (in miles/km) from the `location` center to include in the search.

*   **Type:** `number`
*   **Default:** LinkedIn's default (usually 25 miles)
*   **Example:** `distance=10` (Strictly within the city)
*   **Example:** `distance=100` (Include surrounding regions)

---

## Complete Example URL

**Scenario:** Find **10** **Full-Time** **React** jobs in **Bangalore**, posted in the **last 24 hours**, and fetch their **full descriptions**.

```
http://localhost:3000/api/v1/jobs/search?searchTerm=React&location=Bangalore&jobType=fulltime&hoursOld=24&resultsWanted=10&fetchDescription=true
```
