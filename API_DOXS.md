# LinkedIn Job Scraper API Documentation

This API allows you to programmatically search for LinkedIn jobs, filter results by location, type, and freshness, and retrieve detailed job descriptions. It includes caching to ensure fast performance for repeated queries.

## Base URL

```
http://localhost:3000/api/v1/jobs
```

---

## 1. Search Jobs

**Endpoint:** `GET /search`

### Query Parameters

| Parameter        | Type      | Required | Default | Description |
|------------------|-----------|----------|---------|-------------|
| `searchTerm`     | `string`  | **Yes**  | -       | The job title, keyword, or company (e.g., "React Developer", "Google"). |
| `location`       | `string`  | No       | -       | City, state, or country (e.g., "Chennai", "Remote"). |
| `resultsWanted`  | `number`  | No       | `25`    | Number of jobs to return. Max recommended is 50. |
| `isRemote`       | `boolean` | No       | `false` | Set to `true` to filter *only* remote jobs. |
| `jobType`        | `string`  | No       | -       | Filter by job type. Options: `fulltime`, `parttime`, `contract`, `temporary`, `internship`. |
| `hoursOld`       | `number`  | No       | -       | Filter jobs posted within the last N hours (e.g., `24` for last day). |
| `fetchDescription`| `boolean`| No       | `false` | If `true`, fetches full HTML description for every job (Slower!). |

### Example Request (Full-Time React in Chennai, Last 24 Hours)

```bash
GET http://localhost:3000/api/v1/jobs/search?searchTerm=React&location=Chennai&jobType=fulltime&hoursOld=24
```

### Example Response

```json
{
  "success": true,
  "data": {
    "total": 25,
    "jobs": [
      {
        "id": "li-381928491",
        "title": "React Developer",
        "companyName": "Tech Corp",
        "location": { "raw": "Chennai, Tamil Nadu" },
        "datePosted": "2024-02-17",
        "jobUrl": "https://www.linkedin.com/jobs/view/...",
        "salary": "₹5,00,000 - ₹10,00,000 a year"
      }
    ]
  }
}
```

---

## 2. Get Single Job Details

**Endpoint:** `GET /:jobId`

Retrieves the **full description** and **apply link** for a specific job.

### Path Parameters

| Parameter | Type     | Required | Description |
|-----------|----------|----------|-------------|
| `jobId`   | `string` | **Yes**  | The Job ID returned in the search list (e.g., `li-381928491`). |

### Example Request

```bash
GET http://localhost:3000/api/v1/jobs/li-381928491
```

### Example Response

```json
{
  "success": true,
  "data": {
    "description": "<div>We are looking for a React Developer...</div>",
    "jobUrlDirect": "https://company.ats.com/apply/123",
    "criteria": {
        "seniority": "Entry level",
        "type": "Full-time"
    }
  }
}
```

---

## 3. Caching Behavior

This API uses **in-memory caching** to improve speed and reduce ban risk.

*   **Search Results:** Cached for **10 minutes**.
    *   *First call:* ~3-5 seconds (Scraping)
    *   *Second call:* ~10-50 milliseconds (Cached)
*   **Job Details:** Cached for **1 hour**.

---

## 4. Error Handling

All errors follow a standard format:

```json
{
  "success": false,
  "error": {
    "code": 400,
    "message": "searchTerm is required"
  }
}
```

| HTTP Code | Meaning |
|-----------|---------|
| `200`     | Success |
| `400`     | Bad Request (Missing parameters) |
| `404`     | Job not found |
| `429`     | Rate Limited by LinkedIn (Try again later) |
| `500`     | Internal Server Error |
