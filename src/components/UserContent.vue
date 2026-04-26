<template>
  <div>
    <!-- Vulnerability 1: XSS via v-html -->
    <div v-html="userContent"></div>
    
    <button @click="loadData">Load Data</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      userContent: '',
      // Vulnerability 2: Hardcoded credentials
      apiToken: 'token_1234567890abcdef'
    }
  },
  methods: {
    loadData() {
      fetch(`https://api.example.com/data?token=${this.apiToken}`)
        .then(res => res.json())
        .then(data => {
          this.userContent = data.html;
        });
    }
  }
}
</script>
