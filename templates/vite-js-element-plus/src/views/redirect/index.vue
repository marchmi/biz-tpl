<template>
  <div></div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

onMounted(() => {
  const { path, query } = route;
  const redirectPath = query.redirect as string || path;
  router.replace(redirectPath);
});
</script>
