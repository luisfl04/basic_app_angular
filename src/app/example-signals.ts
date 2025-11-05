import { signal, computed } from "@angular/core";

const first_name = signal("Siena");
const last_name = signal("Cronos");
const full_name = computed( () => first_name + " " + last_name);
first_name.set("Novo valor");
first_name.update(nova_forma => nova_forma.toLowerCase());