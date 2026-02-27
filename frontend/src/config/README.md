# Content Configuration Guide

## Overview

All website content is now centralized in a single file: `config/content.ts`

This makes it easy to update text, headings, descriptions, and other content without navigating through multiple component files.

## How to Edit Content

### 1. Open the Content File

Open `config/content.ts` in your editor.

### 2. Find the Section You Want to Edit

The file is organized by sections:

```typescript
siteContent = {
  site: { ... },           // Site metadata
  navigation: { ... },     // Navigation menu items
  hero: { ... },          // Hero section content
  about: { ... },         // About section content
  services: { ... },      // Services section content
  stats: { ... },         // Statistics section
  process: { ... },       // Process steps
  testimonials: { ... },  // Client testimonials
  contact: { ... },       // Contact information
  footer: { ... },        // Footer content
  // ... and more
}
```

### 3. Edit the Content

Simply change the text values:

```typescript
// Before
hero: {
  headline: {
    line1: 'Transforming Enterprises with',
  }
}

// After - just change the text
hero: {
  headline: {
    line1: 'Revolutionizing Businesses with',
  }
}
```

## Common Editing Tasks

### Update Hero Section Headline

```typescript
hero: {
  headline: {
    line1: 'Your First Line',
    line2: 'Your Second Line',
    line3: 'Your Third Line',
  },
  subtext: 'Your description text here',
}
```

### Update Services

```typescript
services: {
  serviceList: [
    {
      title: 'Your Service Name',
      description: 'Service description',
      items: [
        'Feature 1',
        'Feature 2',
        'Feature 3',
      ],
    },
  ],
}
```

### Update Contact Information

```typescript
contact: {
  info: {
    phone: {
      value: '+1 234 567 8900',
      href: 'tel:+12345678900',
    },
    email: {
      value: 'contact@example.com',
      href: 'mailto:contact@example.com',
    },
  },
}
```

### Update Testimonials

```typescript
testimonials: {
  reviews: [
    {
      name: 'Client Name',
      role: 'Their Position',
      rating: 5,
      text: 'Their testimonial text',
    },
  ],
}
```

### Update Statistics

```typescript
stats: {
  items: [
    { value: 14, label: 'Years', suffix: '+' },
    { value: 150, label: 'Happy Clients', suffix: '+' },
  ],
}
```

## Tips

1. **Save and Refresh**: After editing, save the file and refresh your browser to see changes
2. **Maintain Structure**: Keep the object structure intact (don't remove properties)
3. **Use Quotes**: Always wrap text in quotes: `'Your text here'`
4. **Arrays**: When editing lists (items with `[...]`), keep the square brackets and commas
5. **Numbers**: Statistics and IDs don't need quotes: `value: 100`

## Need to Add More Content?

If you need to add new items (like a new service or testimonial):

1. Find the array you want to add to (look for `[...]`)
2. Copy an existing item's structure
3. Add a comma after the last item
4. Paste and edit your new item

Example - Adding a new service:

```typescript
serviceList: [
  {
    id: 1,
    title: 'Existing Service',
    description: '...',
  },
  // Add comma above, then add new item:
  {
    id: 2,
    title: 'New Service',
    description: 'New service description',
  },
],
```

## Questions?

If you need to update something and can't find it in the content file, it might be:

- An image path (these are also in the content file)
- A style/design element (these are in component files)
- A functional element (these require code changes)

For any issues, check that:

- All quotes are properly closed
- All commas are in place
- No brackets or braces are missing
- The structure matches the original format
