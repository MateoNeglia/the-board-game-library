import { useRoute } from "vue-router";
import { onMounted, ref } from "vue";
import { getGamesCollection } from "../services/game-collection.js";

export function useGameCollection() {
  const route = useRoute();
  const game = ref({
    id: "",
    name: "",
    description: "",
    cover: "",
    player_count: "",
    duration: "",
  });
  const loading = ref(true);

  onMounted(async () => {
    const data = await getGamesCollection(route.params.id);    
    game.value = Array.isArray(data) ? data : [data]; 
    loading.value = false;
  });

  return {
    game,
    loading,
  };
}
