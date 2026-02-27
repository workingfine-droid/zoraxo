# Content Structure Overview

## 📋 Complete Content File Structure

This is the complete hierarchical structure of all content available in `config/content.ts`

```
siteContent
│
├── 🏢 site
│   ├── name
│   ├── tagline
│   └── description
│
├── 🧭 navigation
│   └── menuItems[]
│       ├── label
│       └── href
│
├── 🎯 hero
│   ├── headline
│   │   ├── line1
│   │   ├── line2
│   │   └── line3
│   ├── subtext
│   └── buttons
│       ├── primary { text, href }
│       └── secondary { text, href }
│
├── 📖 about
│   ├── badge
│   ├── title
│   ├── description
│   ├── features[]
│   │   ├── title
│   │   └── description
│   ├── stats
│   │   ├── experience
│   │   ├── projects
│   │   └── clients
│   └── images
│       ├── image1, image1Alt
│       └── image2, image2Alt
│
├── 🛠️ services
│   ├── badge
│   ├── title
│   ├── subtitle
│   └── serviceList[]
│       ├── id
│       ├── title
│       ├── description
│       ├── items[]
│       └── bgColor
│
├── 📊 stats
│   └── items[]
│       ├── value
│       ├── label
│       └── suffix
│
├── ⚙️ process
│   ├── badge
│   ├── title
│   ├── subtitle
│   ├── steps[]
│   │   ├── id
│   │   ├── title
│   │   ├── description
│   │   └── image
│   └── videoSection
│       ├── title
│       ├── buttonText
│       └── buttonHref
│
├── 💬 testimonials
│   ├── badge
│   ├── title
│   ├── subtitle
│   └── reviews[]
│       ├── id
│       ├── name
│       ├── role
│       ├── image
│       ├── rating
│       └── text
│
├── 📞 contact
│   ├── badge
│   ├── title
│   ├── subtitle
│   ├── info
│   │   ├── phone { label, value, href }
│   │   ├── email { label, value, href }
│   │   └── address { label, value }
│   └── form
│       ├── title
│       ├── fields
│       │   ├── name { label, placeholder }
│       │   ├── email { label, placeholder }
│       │   ├── phone { label, placeholder }
│       │   ├── subject { label, placeholder }
│       │   └── message { label, placeholder }
│       └── submitButton
│
├── 👣 footer
│   ├── brand
│   │   ├── name
│   │   ├── tagline
│   │   └── description
│   ├── social
│   │   ├── facebook
│   │   ├── twitter
│   │   ├── instagram
│   │   ├── dribbble
│   │   └── linkedin
│   ├── sections
│   │   ├── services { title, links[] }
│   │   ├── company { title, links[] }
│   │   └── support { title, links[] }
│   ├── contact
│   │   ├── title
│   │   ├── email
│   │   ├── phone
│   │   └── address
│   └── copyright
│       ├── year
│       ├── text
│       └── companyName
│
├── 📣 cta
│   ├── title
│   ├── subtitle
│   ├── buttonText
│   └── buttonHref
│
├── 🏆 whyChooseUs
│   ├── badge
│   ├── title
│   ├── subtitle
│   └── reasons[]
│       ├── title
│       ├── description
│       └── icon
│
├── 🤝 partners
│   ├── badge
│   ├── title
│   ├── subtitle
│   └── logos[]
│       ├── name
│       └── image
│
├── 📱 caseStudies
│   ├── badge
│   ├── title
│   ├── subtitle
│   └── studies[]
│       ├── id
│       ├── title
│       ├── client
│       ├── industry
│       ├── challenge
│       ├── solution
│       ├── results[]
│       ├── image
│       └── technologies[]
│
├── 📝 blog
│   ├── badge
│   ├── title
│   ├── subtitle
│   └── posts[]
│       ├── id
│       ├── title
│       ├── excerpt
│       ├── author
│       ├── date
│       ├── category
│       ├── image
│       └── readTime
│
├── 💼 careers
│   ├── badge
│   ├── title
│   ├── subtitle
│   ├── description
│   ├── benefits[]
│   ├── openPositions[]
│   │   ├── id
│   │   ├── title
│   │   ├── department
│   │   ├── location
│   │   ├── type
│   │   └── experience
│   └── cta { text, href }
│
├── 📄 articles
│   ├── badge
│   ├── title
│   ├── subtitle
│   └── categories[]
│
├── 🎓 experience
│   ├── badge
│   ├── title
│   ├── subtitle
│   └── timeline[]
│       ├── year
│       ├── title
│       └── description
│
└── 📺 topbar
    ├── email
    ├── phone
    ├── workingHours
    └── socialLinks
        ├── facebook
        ├── twitter
        ├── linkedin
        └── instagram
```

---

## 📌 Legend

- 📦 **Object**: Contains multiple related fields
- 📋 **Array[]**: List of items (can have multiple entries)
- 📝 **Field**: Single text/value field

---

## 🎯 Most Frequently Edited Sections

### 1. Contact Information (Update in 3 places)

```
├── contact.info.phone
├── contact.info.email
├── footer.contact
└── topbar
```

### 2. Hero Section (Main headline)

```
└── hero.headline
    ├── line1
    ├── line2
    └── line3
```

### 3. Services

```
└── services.serviceList[]
    ├── title
    ├── description
    └── items[]
```

### 4. Testimonials

```
└── testimonials.reviews[]
    ├── name
    ├── role
    └── text
```

### 5. Company Info

```
├── site (main info)
├── about (about section)
└── footer.brand (footer info)
```

---

## 🔄 How Arrays Work

Arrays are lists that can have multiple items:

```typescript
// Array with 2 items
menuItems: [
  { label: 'Home', href: '#home' }, // Item 1
  { label: 'About', href: '#about' }, // Item 2
];

// To add Item 3:
menuItems: [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' }, // New item
];
```

---

## 🎨 What Each Section Controls

| Section        | Website Part      | Contains                            |
| -------------- | ----------------- | ----------------------------------- |
| `site`         | General site info | Name, tagline, description          |
| `navigation`   | Top menu          | Menu items                          |
| `hero`         | Homepage banner   | Main headline, description, buttons |
| `about`        | About section     | Company info, features, stats       |
| `services`     | Services section  | All services offered                |
| `stats`        | Statistics bar    | Numbers and labels                  |
| `process`      | Process section   | Step-by-step process                |
| `testimonials` | Client reviews    | Customer testimonials               |
| `contact`      | Contact section   | Contact info and form               |
| `footer`       | Page footer       | Footer links, info, copyright       |
| `topbar`       | Top bar           | Contact info, social links          |

---

## 💾 File Information

**Location**: `d:\TTSPL\zoraxo\config\content.ts`

**Size**: ~800+ lines of organized content

**Format**: TypeScript with type definitions

**Import Path**: `@/config/content` or `../config/content`

---

## 🚀 Quick Start

1. **Open**: `config/content.ts`
2. **Find**: Use Ctrl+F to search for text you want to change
3. **Edit**: Change the text between quotes
4. **Save**: Ctrl+S
5. **View**: Refresh browser to see changes

---

## ✅ Validation Checklist

Before saving your changes:

- [ ] All quotes are closed (`'text'` or `"text"`)
- [ ] Commas separate items in arrays
- [ ] No missing brackets `{` `}` or `[` `]`
- [ ] Property names unchanged (before the `:`)
- [ ] Structure maintained

---

## 📞 Content Update Examples

### Change phone number everywhere:

Search for: `983 877 8808`
Update: All instances to your new number

### Change company name:

Search for: `ZORAXO`
Update: In `site.name` and `footer.brand.name`

### Update hero headline:

Go to: `siteContent.hero.headline`
Edit: `line1`, `line2`, `line3`

### Add new service:

Go to: `siteContent.services.serviceList`
Copy: Last service object
Paste: After it (with comma before)
Edit: Change title, description, items

---

## 🎯 Remember

✓ **One File** = All Content
✓ **Easy to Find** = Use search
✓ **Type Safe** = TypeScript helps prevent errors
✓ **Organized** = Sections clearly labeled
✓ **Documented** = Comments explain everything
