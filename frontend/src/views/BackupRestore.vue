<template>
  <div>
    <h2>Backup and Restore</h2>
    <div class="mb-4">
      <h3>Backup</h3>
      <input v-model="backupDbName" placeholder="Database Name" class="form-control mb-2">
      <input v-model="backupTableName" placeholder="Table Name (optional)" class="form-control mb-2">
      <button class="btn btn-success" @click="backup">Backup</button>
      <p v-if="backupDetails">Time: {{ backupDetails.time }}ms, Size: {{ backupDetails.size }} bytes</p>
    </div>
    <div class="mb-4">
      <h3>Restore</h3>
      <select v-model="selectedFile" class="form-control mb-2">
        <option v-for="file in backupFiles" :key="file.file" :value="file.file">{{ file.file }} ({{ file.size }} bytes)</option>
      </select>
      <input v-model="restoreDbName" placeholder="Target Database Name" class="form-control mb-2">
      <button class="btn btn-warning" @click="restore">Restore</button>
      <p v-if="restoreDetails">Time: {{ restoreDetails.time }}ms, Size: {{ restoreDetails.size }} bytes</p>
    </div>
    <button class="btn btn-info" @click="loadBackups">Refresh Backups</button>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      backupDbName: '',
      backupTableName: '',
      backupDetails: null,
      backupFiles: [],
      selectedFile: '',
      restoreDbName: '',
      restoreDetails: null
    };
  },
  mounted() {
    this.loadBackups();
  },
  methods: {
    async backup() {
      try {
        const res = await axios.post('http://localhost:3000/api/backups/backup', {
          dbName: this.backupDbName,
          tableName: this.backupTableName || undefined
        });
        this.backupDetails = res.data;
        this.loadBackups();
      } catch (err) {
        alert('Backup failed: ' + err.response.data.error);
      }
    },
    async restore() {
      try {
        const res = await axios.post('http://localhost:3000/api/backups/restore', {
          fileName: this.selectedFile,
          targetDbName: this.restoreDbName
        });
        this.restoreDetails = res.data;
      } catch (err) {
        alert('Restore failed: ' + err.response.data.error);
      }
    },
    async loadBackups() {
      try {
        const res = await axios.get('http://localhost:3000/api/backups/list');
        this.backupFiles = res.data;
      } catch (err) {
        alert('Error loading backups: ' + err.message);
      }
    }
  }
};
</script>