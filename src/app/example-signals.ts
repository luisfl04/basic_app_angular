import { signal, computed } from "@angular/core";

const first_name = signal("Siena");
const last_name = signal("Cronos");
const full_name = computed( () => first_name + " " + last_name);
console.log(full_name());
first_name.set("Polo");
console.log(full_name());