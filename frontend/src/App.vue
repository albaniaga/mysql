<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
      <div class="container-fluid">
        <router-link class="navbar-brand" to="/">MySQL Manager</router-link>
        <div class="navbar-nav">
          <router-link class="nav-link" to="/">Databases</router-link>
          <router-link class="nav-link" to="/backup-restore">Backup/Restore</router-link>
          <router-link class="nav-link" to="/create-drop">Create/Drop</router-link>
          <router-link class="nav-link" to="/user-management">Users</router-link>
        </div>
      </div>
    </nav>
    <div class="container mt-4">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'App'
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>