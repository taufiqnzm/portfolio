# Experience and project photos

Edit experiences.json to update the jobs shown on the site. Each job has an images array. All images appear together in a grid, with captions underneath. Select a photo to enlarge it.

Example

{
  "role": "Web Developer",
  "organization": "Company name",
  "dates": "JAN 2027 — APR 2027",
  "highlights": ["Built a dashboard."],
  "images": [
    { "file": "company/dashboard.jpg", "caption": "Dashboard overview", "alt": "A chart on the dashboard" },
    { "file": "company/project.jpg", "caption": "Project page" }
  ]
}

Put photos in experiences/images/company/ and use paths relative to experiences/images/. Use an empty images array for jobs without photos. The alt field is optional and defaults to the caption.

The selected project gallery is managed in projects/stes.json. The portrait is experiences/images/me.jpg.