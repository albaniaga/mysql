<template>
  <div>
    <h2>Databases</h2>
    <h3>Primary Databases</h3>
    <ul class="list-group">
      <li v-for="db in databases.primary" :key="db" class="list-group-item">{{ db }}</li>
    </ul>
    <h3>Backup Databases</h3>
    <ul class="list-group">
      <li v-for="db in databases.backups" :key="db" class="list-group-item">{{ db }}</li>
    </ul>
    <button class="btn btn-primary mt-3" @click="loadDatabases">Refresh</button>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      databases: { primary: [], backups: [] }
    };
  },
  mounted() {
    this.loadDatabases();
  },
  methods: {
    async loadDatabases() {
      try {
        const res = await axios.get('http://localhost:3000/api/databases');
        this.databases = res.data;
      } catch (err) {
        alert('Error loading databases: ' + err.message);
      }
    }
  }
};
</script>