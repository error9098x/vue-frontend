<template>
  <div>
    <div>{{ userContent }}</div>
    
    <button @click="loadData">Load Data</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      userContent: ''
    }
  },
  methods: {
    loadData() {
      const apiToken = process.env.VUE_APP_API_TOKEN;
      fetch(`https://api.example.com/data?token=${apiToken}`)
        .then(res => res.json())
        .then(data => {
          this.userContent = data.text;
        });
    }
  }
}
</script>
