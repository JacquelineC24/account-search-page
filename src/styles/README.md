# Styles Directory

This directory contains all CSS files for the application, organized by component/feature.

## File Structure

- **base.css** - Global reset and base styles (body, *, etc.)
- **layout.css** - App layout structure, page wrappers, breadcrumbs, page titles
- **sidebar.css** - Side navigation menu (SideMenuBar component)
- **navigation.css** - Top navigation bar (MenuBar component)
- **buttons.css** - All button styles (primary, secondary, pagination, etc.)
- **table.css** - Account table and related styles (AccountTable component)
- **filters.css** - Filter panel and filter-related styles (FiltersPanel component)

## Import Order

All CSS files are imported in App.tsx in the following order:
1. base.css (global styles first)
2. layout.css (structure)
3. sidebar.css
4. navigation.css
5. buttons.css
6. table.css
7. filters.css

## Notes

- This structure was created from the original App.css (1374 lines) to improve maintainability
- Duplicate CSS rules were removed during the split
- No functionality or styling was changed, only organization
