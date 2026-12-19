import { writeFileSync } from "node:fs";
import { join } from "node:path";

const card = `Smoky Tomato & White Bean Midnight Soup — serves 1, 15 min, one pot
Thick, garlicky, warmly spiced — slow-cooked taste, two tins.
You need: 1 tbsp olive oil; 80g onion, diced; 2 garlic cloves, sliced; 1 tsp smoked paprika; 1/2 tsp cumin; 1/4 tsp chilli flakes; 400g tin chopped tomatoes; 400g tin white beans, drained; 250ml water; 3/4 tsp salt; 1 tsp sugar; 1 tsp vinegar; 40g bread slice.
Method:
1. Medium heat: cook onion in oil 4 min until soft, not brown. Add garlic and spices; stir 30 sec until fragrant.
2. Add tomatoes, beans, water, salt, sugar. Gentle simmer (small bubbles at edge) 8 min, stir twice; toast bread dark golden meanwhile.
3. Mash 1/3 of beans against pot side; simmer 2 min until soup coats spoon. Stir in vinegar; if flat, add 1/4 tsp salt.
4. Tear toast, dip deep, eat.
Pro tip: Mashed beans release starch for creaminess without cream; keep the rest whole for bite.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), card, "utf8");
