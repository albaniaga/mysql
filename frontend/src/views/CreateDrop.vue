<template>
  <div>
    <h2>Create/Drop Databases and Tables</h2>
    <div class="mb-4">
      <h3>Database</h3>
      <input v-model="dbName" placeholder="Database Name" class="form-control mb-2">
      <button class="btn btn-success me-2" @click="createDb">Create Database</button>
      <button class="btn btn-danger" @click="dropDb">Drop Database</button>
    </div>
    <div class="mb-4">
      <h3>Table</h3>
      <input v-model="tableDbName" placeholder="Database Name" class="form-control mb-2">
      <input v-model="tableName" placeholder="Table Name" class="form-control mb-2">
      <textarea v-model="tableSchema" placeholder="Schema (e.g., id INT PRIMARY KEY, name VARCHAR(255))" class="form-control mb-2" rows="3"></textarea>
      <button class="btn btn-success me-2" @click="createTable">Create Table</button>
      <button class="btn btn-danger" @click="dropTable">Drop Table</button>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      dbName: '',
      tableDbName: '',
      tableName: '',
      tableSchema: ''
    };
  },
  methods: {
    async createDb() {
      try {
        const res = await axios.post('http://localhost:3000/api/databases/create', { dbName: this.dbName });
        alert(res.data.message);
        this.dbName = '';
      } catch (err) {
        alert('Error: ' + err.response.data.error);
      }
    },
    async dropDb() {
      try {
        const res = await axios.delete('http://localhost:3000/api/databases/drop', { data: { dbName: this.dbName } });
        alert(res.data.message);
        this.dbName = '';
      } catch (err) {
        alert('Error: ' + err.response.data.error);
      }
    },
    async createTable() {
      try {
        const res = await axios.post('http://localhost:3000/api/databases/create-table', {
          dbName: this.tableDbName,
          tableName: this.tableName,
          schema: this.tableSchema
        });
        alert(res.data.message);
        this.tableDbName = this.tableName = this.tableSchema = '';
      } catch (err) {
        alert('Error: ' + err.response.data.error);
      }
    },
    async dropTable() {
      try {
        const res = await axios.delete('http://localhost:3000/api/databases/drop-table', {
          data: { dbName: this.tableDbName, tableName: this.tableName }
        });
        alert(res.data.message);
        this.tableDbName = this.tableName = '';
      } catch (err) {
        alert('Error: ' + err.response.data.error);
      }
    }
  }
};
</script>