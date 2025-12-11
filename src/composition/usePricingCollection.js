import { ref } from "vue";
import { getPricingCollection } from "@/services/pricing-collection.js";

export function usePricingCollection() {
  const pricing = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const loadPricing = async () => {
    loading.value = true;
    error.value = null;

    try {
      const data = await getPricingCollection(); 
      pricing.value = data;
    } catch (err) {
      console.error("Error loading pricing:", err);
      error.value = "No se pudo cargar la lista de precios.";
    } finally {
      loading.value = false;
    }
  };

  return {
    pricing,
    loading,
    error,
    loadPricing,
  };
}
