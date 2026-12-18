# hearth

This is the project repository for **hearth**.

## Fixing the Nested Git Repository (`hearth` Submodule)

Currently, the `hearth` folder is tracked as a gitlink/submodule without a `.gitmodules` file, which occurs when a nested `.git` directory exists inside the subfolder. To track its files normally in this repository, run locally:

```bash
git rm --cached hearth
rm -rf hearth/.git
git add hearth
git commit -m "Track hearth directory files directly"
git push
```
