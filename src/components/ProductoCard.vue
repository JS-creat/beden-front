<template>
  <div
    class="group cursor-pointer block bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
  >

    <!-- IMAGEN -->
    <div class="relative h-64 sm:h-72 bg-gray-50 overflow-hidden">

      <span 
        v-if="producto.en_oferta"
        class="absolute top-2.5 left-2.5 bg-red-500 text-white text-[9px] font-black px-2.5 py-1 z-10 uppercase tracking-wider rounded-full shadow-sm"
      >
        OFERTA
      </span>

      <img
        :src="producto.imagen_principal"
        :alt="producto.titulo"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
    </div>

    <!-- INFO -->
    <div class="p-3.5 space-y-1">

      <p class="text-[9px] text-gray-400 uppercase font-bold tracking-widest">
        {{ producto.marca }}
      </p>

      <h3 class="text-[13px] font-semibold text-gray-800 leading-snug line-clamp-2">
        {{ producto.titulo }}
      </h3>

      <div class="h-px bg-gray-100 my-2"></div>

      <div class="flex items-center gap-2 flex-wrap">

        <template v-if="producto.en_oferta">
          <span class="text-sm font-black text-red-500">
            S/ {{ producto.precio }}
          </span>

          <span class="text-[11px] text-gray-400 line-through">
            S/ {{ producto.precio_antes }}
          </span>

          <span class="ml-auto text-[9px] font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded">
            -{{ producto.descuento || 0 }}%
          </span>
        </template>

        <template v-else>
          <span class="text-sm font-bold text-gray-900">
            S/ {{ producto.precio }}
          </span>
        </template>

      </div>

    </div>

  </div>
</template>

<script>
export default {
  props: {
    producto: Object
  }
}
</script>