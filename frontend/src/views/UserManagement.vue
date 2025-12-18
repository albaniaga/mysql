<template>
  <div>
    <h2>User Management</h2>
    <div class="mb-4">
      <h3>Create/Drop User</h3>
      <input v-model="username" placeholder="Username" class="form-control mb-2">
      <input v-model="password" type="password" placeholder="Password" class="form-control mb-2">
      <button class="btn btn-success me-2" @click="createUser">Create User</button>
      <button class="btn btn-danger" @click="dropUser">Drop User</button>
    </div>
    <div class="mb-4">
      <h3>Grant/Revoke Privileges</h3>
      <input v-model="privUsername" placeholder="Username" class="form-control mb-2">
      <input v-model="privDbName" placeholder="Database Name" class="form-control mb-2">
      <select v-model="privileges" multiple class="form-control mb-2">
        <option value="INSERT">INSERT</option>
        <option value="DELETE">DELETE</option>
        <option value="UPDATE">UPDATE</option>
        <option value="CREATE">CREATE</option>
      </select>
      <button class="btn btn-primary me-2" @click="grantPrivileges">Grant</button>
      <button class="btn btn-secondary" @click="revokePrivileges">Revoke</button>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      username: '',
      password: '',
      privUsername: '',
      privDbName: '',
      privileges: []
    };
  },
  methods: {
    async createUser() {
      try {
        const res = await axios.post('http://localhost:3000/api/users/create', {
          username: this.username,
          password: this.password
        });
        alert(res.data.message);
        this.username = this.password = '';
      } catch (err) {
        alert('Error: ' + err.response.data.error);
      }
    },
    async dropUser() {
      try {
        const res = await axios.delete('http://localhost:3000/api/users/drop', { data: { username: this.username } });
        alert(res.data.message);
        this.username = '';
      } catch (err) {
        alert('Error: ' + err.response.data.error);
      }
    },
    async grantPrivileges() {
      try {
        const res = await axios.post('http://localhost:3000/api/users/grant', {
          username: this.privUsername,
          dbName: this.privDbName,
          privileges: this.privileges.join(', ')
        });
        alert(res.data.message);
        this.privUsername = this.privDbName = '';
        this.privileges = [];
      } catch (err) {
        alert('Error: ' + err.response.data.error);
      }
    },
    async revokePrivileges() {
      try {
        const res = await axios.post('http://localhost:3000/api/users/revoke', {
          username: this.privUsername,
          dbName: this.privDbName,
          privileges: this.privileges.join(', ')
        });
        alert(res.data.message);
        this.privUsername = this.privDbName = '';
        this.privileges = [];
      } catch (err) {
        alert('Error: ' + err.response.data.error);
      }
    }
  }
};
</script>