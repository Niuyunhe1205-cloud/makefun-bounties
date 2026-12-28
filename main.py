import os

RECIPE = (
    "Stir 1 cup flour, 2 tsp baking powder, 1 tbsp sugar, 1/2 tsp salt, "
    "3/4 cup buttermilk, 1 egg, 2 tbsp butter; rest 10 min; fry on medium "
    "heat till bubbles pop, flip once, fold in whipped egg white."
)

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w", encoding="utf-8") as f:
    f.write(RECIPE + "\n")
