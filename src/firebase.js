import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  onSnapshot,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export const ADMIN_EMAIL = 'anujshuklarkvm@gmail.com';
export const PROFILE_DOC_ID = 'main';

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

export function isPortfolioAdmin(user) {
  return Boolean(
    user &&
      user.email &&
      user.email.toLowerCase() === ADMIN_EMAIL &&
      user.emailVerified === true
  );
}

export function handleFirestoreError(error, operationType, path) {
  const u = auth.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid || null,
      email: u?.email || null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId || null,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function normalizeLocalhostForAuth() {
  if (typeof window === 'undefined' || !window.location) return false;
  try {
    const standaloneUrl = new URL(window.location.href);
    if (standaloneUrl.hostname === '127.0.0.1') {
      standaloneUrl.hostname = 'localhost';
      window.location.replace(standaloneUrl.toString());
      return true;
    }
  } catch {
    // Ignore malformed URL
  }
  return false;
}

export function isEmbeddedWebview() {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export async function signInWithGoogle() {
  if (normalizeLocalhostForAuth()) {
    return { ok: false, redirected: true, code: 'redirected-localhost' };
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    const cred = await signInWithPopup(auth, provider);
    return { ok: true, user: cred.user };
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : 'auth/unknown';
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, code, message };
  }
}

export async function signOutUser() {
  await signOut(auth);
}

export function subscribeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

function buildProfilePayload(profile, ownerUid) {
  return {
    name: String(profile.name || ''),
    initials: String(profile.initials || 'AS'),
    monogram: String(profile.monogram || 'वृ'),
    role: String(profile.role || ''),
    location: String(profile.location || ''),
    availability: String(profile.availability || ''),
    email: String(profile.email || ''),
    phone: String(profile.phone || ''),
    github: String(profile.github || ''),
    linkedin: String(profile.linkedin || ''),
    avatar: String(profile.avatar || ''),
    bio: String(profile.bio || ''),
    extendedBio: String(profile.extendedBio || ''),
    skillsByCategory: Array.isArray(profile.skillsByCategory) ? profile.skillsByCategory : [],
    education: Array.isArray(profile.education) ? profile.education : [],
    leadership: Array.isArray(profile.leadership) ? profile.leadership : [],
    certifications: Array.isArray(profile.certifications) ? profile.certifications : [],
    ownerUid,
    updatedAt: new Date().toISOString(),
  };
}

function buildProjectPayload(project, ownerUid, order = 0) {
  return {
    id: String(project.id || `proj_${project.slug}`),
    slug: String(project.slug || ''),
    title: String(project.title || ''),
    track: String(project.track || 'full-stack'),
    tags: Array.isArray(project.tags) ? project.tags : [],
    date: String(project.date || '2026'),
    readingTime: String(project.readingTime || '4 min read'),
    summary: String(project.summary || ''),
    techStack: Array.isArray(project.techStack) ? project.techStack : [],
    githubUrl: String(project.githubUrl || ''),
    liveUrl: String(project.liveUrl || ''),
    bannerTheme: String(project.bannerTheme || 'cobalt'),
    architecture: project.architecture || { nodes: [], edges: [] },
    caseStudy: project.caseStudy || {},
    relatedPosts: Array.isArray(project.relatedPosts) ? project.relatedPosts : [],
    order: Number.isFinite(Number(project.order)) ? Number(project.order) : order,
    ownerUid,
    updatedAt: new Date().toISOString(),
  };
}

function buildArticlePayload(article, ownerUid, order = 0) {
  return {
    id: String(article.id || `post_${article.slug}`),
    slug: String(article.slug || ''),
    title: String(article.title || ''),
    track: String(article.track || 'ml-ai'),
    tags: Array.isArray(article.tags) ? article.tags : [],
    date: String(article.date || '2026'),
    readingTime: String(article.readingTime || '4 min read'),
    relatedProjectSlug: String(article.relatedProjectSlug || ''),
    summary: String(article.summary || ''),
    sections: Array.isArray(article.sections) ? article.sections : [],
    order: Number.isFinite(Number(article.order)) ? Number(article.order) : order,
    ownerUid,
    updatedAt: new Date().toISOString(),
  };
}

export async function ensureCloudSeeded(store) {
  const user = auth.currentUser;
  if (!isPortfolioAdmin(user)) return false;

  const profileRef = doc(db, 'portfolio_profile', PROFILE_DOC_ID);
  let snap;
  try {
    snap = await getDoc(profileRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, 'portfolio_profile/main');
  }

  if (snap.exists()) return false;

  const state = store.getState();
  const batch = writeBatch(db);
  batch.set(profileRef, buildProfilePayload(state.profile, user.uid));

  state.projects.forEach((proj, idx) => {
    const ref = doc(db, 'projects', proj.slug);
    batch.set(ref, buildProjectPayload(proj, user.uid, idx));
  });

  state.articles.forEach((post, idx) => {
    const ref = doc(db, 'articles', post.slug);
    batch.set(ref, buildArticlePayload(post, user.uid, idx));
  });

  try {
    await batch.commit();
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'portfolio_profile/main');
  }
}

export async function syncAllDefaultsToCloud(state) {
  const user = auth.currentUser;
  if (!isPortfolioAdmin(user)) {
    throw new Error('Admin authentication required.');
  }

  const existingProjectsSnap = await getDocs(collection(db, 'projects'));
  const existingArticlesSnap = await getDocs(collection(db, 'articles'));

  const batch = writeBatch(db);
  const nextProjectSlugs = new Set(state.projects.map((p) => p.slug));
  const nextArticleSlugs = new Set(state.articles.map((a) => a.slug));

  existingProjectsSnap.forEach((d) => {
    if (!nextProjectSlugs.has(d.id)) {
      batch.delete(d.ref);
    }
  });
  existingArticlesSnap.forEach((d) => {
    if (!nextArticleSlugs.has(d.id)) {
      batch.delete(d.ref);
    }
  });

  batch.set(doc(db, 'portfolio_profile', PROFILE_DOC_ID), buildProfilePayload(state.profile, user.uid));
  state.projects.forEach((proj, idx) => {
    batch.set(doc(db, 'projects', proj.slug), buildProjectPayload(proj, user.uid, idx));
  });
  state.articles.forEach((post, idx) => {
    batch.set(doc(db, 'articles', post.slug), buildArticlePayload(post, user.uid, idx));
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'portfolio_profile/main');
  }
}

export async function saveProfileToCloud(profile) {
  const user = auth.currentUser;
  if (!isPortfolioAdmin(user)) {
    throw new Error('Sign in as portfolio admin to publish profile updates.');
  }
  const path = `portfolio_profile/${PROFILE_DOC_ID}`;
  try {
    await setDoc(doc(db, 'portfolio_profile', PROFILE_DOC_ID), buildProfilePayload(profile, user.uid));
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveProjectToCloud(project, order = 0) {
  const user = auth.currentUser;
  if (!isPortfolioAdmin(user)) {
    throw new Error('Sign in as portfolio admin to publish projects.');
  }
  const path = `projects/${project.slug}`;
  try {
    await setDoc(doc(db, 'projects', project.slug), buildProjectPayload(project, user.uid, order));
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deleteProjectFromCloud(slug) {
  const user = auth.currentUser;
  if (!isPortfolioAdmin(user)) {
    throw new Error('Sign in as portfolio admin to delete projects.');
  }
  const path = `projects/${slug}`;
  try {
    await deleteDoc(doc(db, 'projects', slug));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function saveArticleToCloud(article, order = 0) {
  const user = auth.currentUser;
  if (!isPortfolioAdmin(user)) {
    throw new Error('Sign in as portfolio admin to publish articles.');
  }
  const path = `articles/${article.slug}`;
  try {
    await setDoc(doc(db, 'articles', article.slug), buildArticlePayload(article, user.uid, order));
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deleteArticleFromCloud(slug) {
  const user = auth.currentUser;
  if (!isPortfolioAdmin(user)) {
    throw new Error('Sign in as portfolio admin to delete articles.');
  }
  const path = `articles/${slug}`;
  try {
    await deleteDoc(doc(db, 'articles', slug));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function saveContactMessageToCloud(msg) {
  const user = auth.currentUser;
  if (!user) {
    return { ok: false, requiresAuth: true };
  }
  const path = `contact_messages/${msg.id}`;
  const payload = {
    id: String(msg.id),
    name: String(msg.name || ''),
    email: String(msg.email || ''),
    subject: String(msg.subject || ''),
    message: String(msg.message || ''),
    senderUid: user.uid,
    createdAt: String(msg.createdAt || new Date().toISOString()),
  };
  try {
    await setDoc(doc(db, 'contact_messages', msg.id), payload);
    return { ok: true };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteContactMessageFromCloud(id) {
  const user = auth.currentUser;
  if (!isPortfolioAdmin(user)) return;
  const path = `contact_messages/${id}`;
  try {
    await deleteDoc(doc(db, 'contact_messages', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribePublicPortfolio(callbacks) {
  const { onProfile, onProjects, onArticles, onError } = callbacks;
  let profileSeeded = false;

  const unsubProfile = onSnapshot(
    doc(db, 'portfolio_profile', PROFILE_DOC_ID),
    (snap) => {
      profileSeeded = snap.exists();
      if (snap.exists()) {
        onProfile?.(snap.data(), true);
      } else {
        onProfile?.(null, false);
      }
    },
    (err) => {
      if (onError) onError(err, 'portfolio_profile/main');
    }
  );

  const unsubProjects = onSnapshot(
    collection(db, 'projects'),
    (snap) => {
      const list = snap.docs
        .map((d) => d.data())
        .sort((a, b) => (Number(a.order ?? 999) - Number(b.order ?? 999)));
      if (profileSeeded || list.length > 0) {
        onProjects?.(list, profileSeeded || list.length > 0);
      }
    },
    (err) => {
      if (onError) onError(err, 'projects');
    }
  );

  const unsubArticles = onSnapshot(
    collection(db, 'articles'),
    (snap) => {
      const list = snap.docs
        .map((d) => d.data())
        .sort((a, b) => (Number(a.order ?? 999) - Number(b.order ?? 999)));
      if (profileSeeded || list.length > 0) {
        onArticles?.(list, profileSeeded || list.length > 0);
      }
    },
    (err) => {
      if (onError) onError(err, 'articles');
    }
  );

  return () => {
    unsubProfile();
    unsubProjects();
    unsubArticles();
  };
}

export function subscribeAdminMessages(onMessages, onError) {
  const user = auth.currentUser;
  if (!isPortfolioAdmin(user)) return () => {};
  return onSnapshot(
    collection(db, 'contact_messages'),
    (snap) => {
      const list = snap.docs
        .map((d) => d.data())
        .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
      onMessages?.(list);
    },
    (err) => {
      if (onError) onError(err, 'contact_messages');
    }
  );
}
