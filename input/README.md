# input/

Drop source files here before running a §9 Retrofit or §12 Brand Extraction.

## What goes here

| File type | Used for |
|---|---|
| `.html` / `.htm` | §9 Retrofit — existing email HTML to convert to AJO format |
| `.png` / `.jpg` / `.jpeg` | §9 Retrofit — screenshot of an email to convert visually |
| `.zip` | §9 Retrofit — zipped email package (HTML + assets) |

## What doesn't go here

- Output files — those go in `output/` automatically
- Brand profiles — those are generated into `output/<domain>-<timestamp>/`
- Asset files that belong with a specific output — keep those in the output folder

## Example prompt (§9 Retrofit)

> Convert `input/my-campaign.html` to AJO format.

Claude will create a timestamped subfolder in `output/` with the converted file.
