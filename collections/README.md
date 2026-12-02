# Arrangements of the site

The resources (every `app.json`) are the fixed material. An arrangement is a way of listing them.
The home page offers them under "Arrange by"; a link can open one directly with `?by=<id>`.

| Arrangement | Where it is defined |
|---|---|
| Topic (default) | `collections/homepage.json` |
| View, Level | built in `index.html` from each resource's `interpretations` and `level` |
| A course | one file in `courses/`, e.g. `courses/phys-311.json`; copy `courses/_example.json` |

## Format
A collection has `sections`. Each section has a `title`, a `description`, and `items`:
- `{ "type": "module", "id": "double-slit" }` lists every resource of that module, in the module's order;
- `{ "type": "resource", "id": "n-slits" }` lists one resource.

Optional per section: `"startHere": "<resource id>"` marks one entry.

A course file needs `"type": "course"`, an `id` and a `title`; it then appears under "Arrange by"
with its title. Files whose name starts with `_` are ignored.

## One entry for an app and its guided notebook
A notebook whose `app.json` has `"companionOf": "<app id>"` is shown under that app as
"Guided notebook" whenever both are in the same section.

## Drafts
A resource with `"status": "draft"` is listed in place, marked Draft. Drafts exist only on the
dev site; production receives published resources only.

## How an arrangement is shown
- Cards (default): one card per section with the titles only; the description is the tooltip of each title.
- List: one line per resource with kind, views and level. The visitor's choice of Cards or List is remembered.
- View is always one table: topics as groups, one column per view, plus the level.
The Kind filter (All | Apps | Notebooks) applies to every arrangement; `?kind=apps` or `?kind=notebooks` opens it filtered, and the old `?tab=apps` / `?tab=notebooks` links do the same. List rows carry the description on one line.
