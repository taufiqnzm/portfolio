# Adding experience and photos

Edit experiences.json to add or update a job. Each entry can have an images array. Use an empty array if you have no photos and the site will hide the gallery.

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

Upload images to experiences/images/company/ and use the path relative to experiences/images/ in the file field. Captions appear below each photo. The optional alt field describes the image for screen readers and defaults to the caption. When there are multiple images, the gallery shows previous and next buttons.

Keep commas between entries and use double quotes around text. Use photos you have permission to share and avoid private information.