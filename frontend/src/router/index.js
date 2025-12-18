import { createRouter, createWebHistory } from 'vue-router';
import DatabaseList from '../views/DatabaseList.vue';
import BackupRestore from '../views/BackupRestore.vue';
import CreateDrop from '../views/CreateDrop.vue';
import UserManagement from '../views/UserManagement.vue';

const routes = [
  { path: '/', name: 'DatabaseList', component: DatabaseList },
  { path: '/backup-restore', name: 'BackupRestore', component: BackupRestore },
  { path: '/create-drop', name: 'CreateDrop', component: CreateDrop },
  { path: '/user-management', name: 'UserManagement', component: UserManagement }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;