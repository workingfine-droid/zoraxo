# 🎯 Content Management System - Complete Guide

## 📦 What You've Got

A centralized content management system where **ALL website text is in ONE place**.

### Files Created:

| File                 | Purpose                                             |
| -------------------- | --------------------------------------------------- |
| `content.ts`         | ⭐ **THE MAIN FILE** - Contains all website content |
| `index.ts`           | Easy imports and helper functions                   |
| `README.md`          | Detailed usage guide                                |
| `QUICK_REFERENCE.md` | Quick lookup for finding content                    |
| `STRUCTURE.md`       | Visual structure overview                           |
| `USAGE_EXAMPLES.tsx` | Code examples for developers                        |

---

## 🚀 Quick Start - 3 Steps

### Step 1: Open the Content File

```
Location: config/content.ts
```

### Step 2: Find What You Want to Edit

Use Ctrl+F (or Cmd+F) to search for:

- The text you see on the website
- The section name (hero, services, contact, etc.)

### Step 3: Edit and Save

- Change the text between quotes
- Save the file (Ctrl+S)
- Refresh your browser

**That's it!** ✅

---

## 📝 Common Editing Tasks

### ✏️ Change Hero Headline

**File:** `config/content.ts`
**Location:** Search for `hero: {`

```typescript
hero: {
  headline: {
    line1: 'Your First Line',      // ← Edit this
    line2: 'Your Second Line',     // ← Edit this
    line3: 'Your Third Line',      // ← Edit this
  },
}
```

---

### ✏️ Update Phone Number

**File:** `config/content.ts`
**Find:** Search for `983 877 8808`
**Update:** All occurrences to your new number

Appears in 3 places:

1. Contact section
2. Footer
3. Topbar

---

### ✏️ Update Email Address

**File:** `config/content.ts`
**Find:** Search for `info@zoraxo.com`
**Update:** All occurrences to your new email

---

### ✏️ Edit Services

**File:** `config/content.ts`
**Location:** Search for `services: {`

```typescript
serviceList: [
  {
    id: 1,
    title: 'Service Name', // ← Edit
    description: 'Service description', // ← Edit
    items: [
      'Feature 1', // ← Edit
      'Feature 2', // ← Edit
    ],
  },
  // Add more services by copying this structure
];
```

---

### ✏️ Update Testimonials

**File:** `config/content.ts`
**Location:** Search for `testimonials: {`

```typescript
reviews: [
  {
    id: 1,
    name: 'Client Name', // ← Edit
    role: 'Position', // ← Edit
    rating: 5, // ← Edit
    text: 'Review text here', // ← Edit
  },
];
```

---

### ✏️ Change Statistics

**File:** `config/content.ts`
**Location:** Search for `stats: {`

```typescript
items: [
  { value: 14, label: 'Years', suffix: '+' }, // ← Edit
  { value: 150, label: 'Clients', suffix: '+' }, // ← Edit
];
```

---

### ✏️ Update Contact Info

**File:** `config/content.ts`
**Location:** Search for `contact: {`

```typescript
contact: {
  info: {
    phone: {
      value: '+1 234 567 8900',          // ← Edit display text
      href: 'tel:+12345678900',          // ← Edit link (no spaces)
    },
    email: {
      value: 'info@example.com',         // ← Edit
      href: 'mailto:info@example.com',   // ← Edit
    },
  },
}
```

---

### ✏️ Edit Footer Links

**File:** `config/content.ts`
**Location:** Search for `footer: {`

```typescript
sections: {
  services: {
    title: 'Our Services',
    links: [
      { label: 'Link Text', href: '#url' },  // ← Edit
      // Add more links here
    ],
  },
}
```

---

## 📚 Documentation Files Guide

### 1. **README.md** - Start Here

- Detailed instructions
- How to edit content
- Best practices
- Troubleshooting

### 2. **QUICK_REFERENCE.md** - Finding Content

- Where each type of content is located
- Common tasks
- Search tips

### 3. **STRUCTURE.md** - Visual Overview

- Complete content structure
- Tree diagram of all sections
- Most frequently edited sections

### 4. **USAGE_EXAMPLES.tsx** - For Developers

- Code examples
- How components use the content
- Implementation patterns

---

## 🎯 The Content Structure

```
config/
├── content.ts          ⭐ EDIT THIS FILE FOR ALL CONTENT
├── index.ts           Helper exports
├── README.md          Detailed guide
├── QUICK_REFERENCE.md Quick lookup
├── STRUCTURE.md       Visual structure
└── USAGE_EXAMPLES.tsx Code examples
```

---

## 🔍 What's in content.ts?

### All Website Sections:

1. **Site Info** - Company name, tagline, description
2. **Navigation** - Menu items
3. **Hero** - Main banner headline and buttons
4. **About** - About section content
5. **Services** - All services offered
6. **Stats** - Statistics/numbers
7. **Process** - Step-by-step process
8. **Testimonials** - Client reviews
9. **Contact** - Contact information and form
10. **Footer** - Footer content and links
11. **CTA** - Call-to-action sections
12. **Why Choose Us** - Benefits and reasons
13. **Partners** - Partner logos
14. **Case Studies** - Project success stories
15. **Blog** - Blog posts
16. **Careers** - Job openings
17. **Experience** - Company timeline
18. **Topbar** - Top bar content

**Everything in ONE file! 🎉**

---

## ✅ Editing Checklist

Before saving changes:

- [ ] Text is between quotes: `'text here'` or `"text here"`
- [ ] Commas separate array items
- [ ] Brackets are balanced: `{` matches `}`, `[` matches `]`
- [ ] Property names (before `:`) are unchanged
- [ ] No syntax errors (editor will show red underlines)

---

## 💡 Pro Tips

### 1. Use Search (Ctrl+F)

> Don't scroll through the file. Just search for the text you want to change.

### 2. Edit Small Changes First

> Make one change, save, and test before making more changes.

### 3. Copy for New Items

> Adding a new service or testimonial? Copy an existing one and modify it.

### 4. Keep a Backup

> Before major changes, save a copy of `content.ts`

### 5. Check the Browser Console

> If something breaks, press F12 in your browser to see error messages.

---

## 🎨 Adding New Content

### To Add a New Service:

1. Open `config/content.ts`
2. Find `serviceList: [`
3. Go to the last service item
4. After the closing `}`, add a comma `,`
5. Copy an existing service
6. Paste it below
7. Edit the content
8. Save

Example:

```typescript
serviceList: [
  {
    id: 1,
    title: 'Existing Service',
    // ... rest of service
  }, // ← Make sure there's a comma here
  {
    id: 2,
    title: 'New Service', // ← Edit these
    description: 'New description',
    items: ['Feature 1', 'Feature 2'],
  },
];
```

**Same pattern works for:**

- Testimonials
- Blog posts
- Career positions
- Case studies
- Menu items
- Footer links

---

## 🚨 Troubleshooting

### Changes Not Showing?

1. Make sure you saved the file (Ctrl+S)
2. Refresh your browser (Ctrl+R or F5)
3. Try hard refresh (Ctrl+Shift+R)
4. Check if the component imports from `@/config/content`

### Syntax Error?

1. Check for missing commas
2. Check for unclosed quotes
3. Check for missing brackets
4. Your editor will show red underlines on errors

### Can't Find Content?

1. Use Ctrl+F to search for the visible text
2. Check QUICK_REFERENCE.md to find the section
3. Look at the section headers (they're clearly labeled with `// ===`)

---

## 🎓 Learning Path

1. **First:** Read the "Quick Start" section above
2. **Then:** Open `config/content.ts` and explore
3. **Practice:** Make a small change and test it
4. **Reference:** Keep QUICK_REFERENCE.md handy
5. **Advanced:** Check USAGE_EXAMPLES.tsx for integration

---

## 📞 Need Help?

### Documentation Files (in order of usefulness):

1. **README.md** - Comprehensive guide
2. **QUICK_REFERENCE.md** - Quick lookups
3. **STRUCTURE.md** - Visual structure
4. **USAGE_EXAMPLES.tsx** - Code examples

### Quick Answers:

- **Where is X?** → Check QUICK_REFERENCE.md
- **How do I edit Y?** → Check README.md
- **What's the structure?** → Check STRUCTURE.md
- **Code examples?** → Check USAGE_EXAMPLES.tsx

---

## 🎯 Remember

✓ **One File** = `config/content.ts`
✓ **All Content** = Everything in one place
✓ **Easy to Find** = Use search
✓ **Well Organized** = Clear sections
✓ **Well Documented** = Multiple guides

---

## 🌟 Benefits

### Before:

❌ Content scattered across 20+ component files
❌ Hard to find what to edit
❌ Must know React/TypeScript to change text
❌ Risk of breaking components
❌ Time-consuming updates

### After:

✅ All content in ONE file
✅ Easy to find with search
✅ Edit text without touching code
✅ Safe and organized
✅ Quick updates

---

## 🚀 You're Ready!

Open `config/content.ts` and start editing!

**Remember:**

- Search for what you want to change
- Edit the text
- Save the file
- Refresh your browser

**That's all there is to it!** 🎉

---

## 📋 Quick Reference Card

```
FILE TO EDIT: config/content.ts

TO FIND CONTENT: Press Ctrl+F and search

TO EDIT: Change text between quotes 'like this'

TO SAVE: Press Ctrl+S

TO TEST: Refresh browser (F5)

STUCK?: Check README.md or QUICK_REFERENCE.md
```

---

### Happy Editing! 🎉

You now have complete control over all website content from one single file.
