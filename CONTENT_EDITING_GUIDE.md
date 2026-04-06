# Editing Portfolio Content Dynamically

This portfolio is now configured to load all content from a single JSON file: `data/portfolio.json`

You can edit your portfolio information by modifying this file - **no code changes required!**

## Quick Start

1. Open `data/portfolio.json`
2. Edit the values you want to change
3. Save the file
4. Refresh your browser to see changes (or restart dev server if needed)

## What You Can Edit

### 1. Profile Information (`profile`)
```json
"profile": {
  "name": "Your Name",
  "title": "Your Job Title",
  "email": "your@email.com",
  "location": "Your Location",
  "image": "/profile.jpg",
  "description": "Your bio description"
}
```

### 2. Social Links (`social`)
```json
"social": {
  "github": "https://github.com/yourusername",
  "linkedin": "https://linkedin.com/in/yourprofile",
  "instagram": "https://instagram.com/yourhandle",
  "facebook": "https://facebook.com/yourprofile",
  "email": "mailto:your@email.com"
}
```
**Note:** Remove any social link you don't want to show by deleting that line.

### 3. Hero Section (`hero`)
```json
"hero": {
  "greeting": "Hi, I'm",
  "ctaButtons": {
    "primary": "Get In Touch",
    "secondary": "View Projects"
  }
}
```

### 4. About Section (`about`)
```json
"about": {
  "subtitle": "Your subtitle",
  "journeyTitle": "My Journey",
  "coreQualities": ["Quality 1", "Quality 2", "Quality 3"],
  "highlights": [
    {
      "title": "Highlight Title",
      "description": "Description text",
      "icon": "Code2"
    }
  ],
  "descriptions": [
    "Paragraph 1 about yourself",
    "Paragraph 2 about yourself",
    "Paragraph 3 about yourself"
  ]
}
```

### 5. Journey/Timeline (`journey`)
Array of timeline items:
```json
{
  "year": "2022 - Present",
  "type": "work",  // Options: "work", "education", "certification"
  "title": "Job Title",
  "organization": "Company Name",
  "description": "Description of your role",
  "website": "https://company.com",  // Optional
  "ecomSite": "https://shop.company.com",  // Optional
  "highlights": [
    "Achievement 1",
    "Achievement 2"
  ]
}
```

### 6. Skills (`skills`)
```json
"skills": {
  "stats": [
    { "value": "10+", "label": "Years Experience" },
    { "value": "20+", "label": "Technologies" },
    { "value": "5+", "label": "Major Projects" }
  ],
  "categories": [
    {
      "category": "Category Name",
      "skills": ["Skill 1", "Skill 2", "Skill 3"]
    }
  ]
}
```

### 7. Projects (`projects`)
Array of project objects:
```json
{
  "title": "Project Name",
  "platform": "Technology Platform",
  "teamSize": 3,
  "description": "Project description",
  "demoUrl": "https://demo-link.com",  // Set to null if no demo
  "githubUrl": "https://github.com/...",  // Set to null if private
  "features": [
    "Feature 1",
    "Feature 2"
  ],
  "technologies": ["Tech 1", "Tech 2"],
  "role": "Your role in the project"
}
```

### 8. Background Technologies (`technologies`)
These are the floating tech icons in the hero background:
```json
{
  "name": "React",
  "position": "top-20 left-[10%]",
  "size": "text-2xl",
  "delay": 0,
  "color": "text-cyan-500 dark:text-cyan-300",
  "icon": "Layers"
}
```
Available icons: `Code2`, `Database`, `Smartphone`, `Layers`, `Coffee`, `Server`, `FileCode`, `Globe`, `Box`, `Layout`, `Terminal`, `Palette`, `GitBranch`, `FileJson`, `FileText`, `Monitor`

### 9. Code Symbols (`codeSymbols`)
Background decorative code symbols:
```json
{
  "symbol": "{}",
  "position": "top-24 left-[5%]",
  "size": "text-6xl",
  "rotation": "rotate-12"
}
```

## Important Notes

1. **JSON Format**: Make sure to maintain proper JSON syntax:
   - All strings must be in double quotes
   - No trailing commas after the last item in arrays/objects
   - Use `null` (without quotes) for empty values, not `"null"`

2. **Images**: Place your profile image in the `public/` folder and update the `profile.image` path

3. **Icons**: Only use the icon names listed above. Adding new icons requires code changes.

4. **Translations**: Text that appears in multiple languages is still managed in `app/i18n/` files (en.ts, hi.ts, ur.ts, ar.ts)

## Need More Dynamic Content?

For a truly CMS-like experience without touching code, consider these options:

### Option 1: Notion as CMS (Free)
- Store your content in Notion pages
- Use Notion API to fetch data
- Requires small code changes to fetch from API

### Option 2: Google Sheets (Free)
- Store content in a Google Sheet
- Use Google Sheets API
- Good for tabular data like projects/skills

### Option 3: Sanity.io (Free tier available)
- True headless CMS
- Visual editing interface
- More complex setup but very powerful

### Option 4: JSONBin or similar (Free tier)
- Host your JSON file externally
- Fetch it at build time or runtime
- Good for simple setups

## Troubleshooting

**Changes not showing?**
1. Check that JSON syntax is valid (use a JSON validator)
2. Restart the dev server: `npm run dev`
3. Clear browser cache and hard refresh

**Broken layout?**
- Make sure you didn't delete required fields
- Check that arrays have at least one item
- Verify all URLs start with `http://` or `https://`

**Want to revert?**
- The original content is still in your git history
- Or restore from your backup
