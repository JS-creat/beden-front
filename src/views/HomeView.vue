<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-8 py-10">

    <div class="mb-7">
      <h2 class="text-sm font-black uppercase tracking-[0.2em] text-gray-900">
        Todos los productos
      </h2>
      <p class="text-xs text-gray-400 mt-0.5">
        {{ productos.length }} artículos
      </p>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">

      <ProductoCard
        v-for="producto in productos"
        :key="producto.id"
        :producto="producto"
      />

    </div>

  </div>
</template>

<script>
import ProductoCard from '../components/ProductoCard.vue';
export default {
    components: {
        ProductoCard
    },
    data() {
        return {
            productos: []
        }
    },
    mounted() {
        fetch('http://localhost:8000/api/productos')
            .then(res => res.json())
            .then(data => {
                this.productos = data.data
            })
    }
}
</script>