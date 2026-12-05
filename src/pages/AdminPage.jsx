import { useState, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Search,
  Users,
  Images,
  MapPin,
  Mail,
  CheckCircle2,
  AlertCircle,
  X,
  Database,
  RefreshCw,
  Upload,
  Award,
  KeyRound,
  Eye,
  EyeOff,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import ProgramIllustration from '../components/ProgramIllustration';
import { apiRequest, getMediaUrl } from '../lib/api';

const TOKEN_STORAGE_KEY = 'goss_admin_token';
const MAX_IMAGE_BYTES = 500 * 1024;

const AREA_OPTIONS = [
  { value: 'regional', label: 'Regional Area' },
  { value: 'working', label: 'Working Area' },
  { value: 'cultural', label: 'Cultural Track' },
];

const AREA_CATEGORY_OPTIONS = [
  { value: 'beauty', label: 'Beauty & Personal Care' },
  { value: 'vocational', label: 'Vocational Training' },
  { value: 'sports', label: 'Sports Training' },
  { value: 'cultural', label: 'Cultural Training' },
];

const AREA_LABEL_MAP = Object.fromEntries(AREA_OPTIONS.map((item) => [item.value, item.label]));
const CATEGORY_LABEL_MAP = Object.fromEntries(
  AREA_CATEGORY_OPTIONS.map((item) => [item.value, item.label])
);

const EMPTY_AREA_PROGRAM = {
  title: '',
  description: '',
  area: 'regional',
  categoryId: 'vocational',
  photo: '',
  displayOrder: 0,
  isActive: true,
};

const EMPTY_MEMBER = {
  name: '',
  designation: '',
  category: 'Committee Member',
  location: '',
  phone: '',
  email: '',
  bio: '',
  photoUrl: '',
  displayOrder: 0,
  isActive: true,
};

const EMPTY_GALLERY_ITEM = {
  image: '',
  displayOrder: 0,
  isDocumentedPhoto: true,
  isActive: true,
};

const EMPTY_MANAGEMENT_MEMBER = {
  name: '',
  designation: '',
  badge: 'Executive Leadership',
  bio: '',
  photoUrl: '',
  displayOrder: 0,
  isActive: true,
};

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.readAsDataURL(file);
  });
}

async function uploadAdminImage(file, token) {
  if (!file) throw new Error('No file selected.');
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error('Image size must not exceed 500 KB.');
  }
  const dataUrl = await readFileAsDataUrl(file);
  const { ok, payload } = await apiRequest('/api/upload', {
    method: 'POST',
    body: { dataUrl, filename: file.name },
    token,
  });
  if (!ok || !payload?.url) {
    throw new Error(payload?.message || 'Image upload failed.');
  }
  return payload.url;
}

export default function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [adminUser, setAdminUser] = useState(null);
  const [health, setHealth] = useState(null);

  // Login form state
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard tabs & data
  const [activeTab, setActiveTab] = useState('members');
  const [members, setMembers] = useState([]);
  const [managementItems, setManagementItems] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [areaItems, setAreaItems] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [toast, setToast] = useState(null);

  // Member filter
  const [searchQuery, setSearchQuery] = useState('');

  // Management filter
  const [managementSearch, setManagementSearch] = useState('');

  // Area filters
  const [areaSearch, setAreaSearch] = useState('');
  const [areaTypeFilter, setAreaTypeFilter] = useState('All');

  // Member Create/Edit Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState(null);
  const [memberForm, setMemberForm] = useState(EMPTY_MEMBER);
  const [memberErrors, setMemberErrors] = useState({});
  const [savingMember, setSavingMember] = useState(false);
  const [uploadingMemberPhoto, setUploadingMemberPhoto] = useState(false);

  // Management Create/Edit Modal
  const [managementModalOpen, setManagementModalOpen] = useState(false);
  const [editingManagementId, setEditingManagementId] = useState(null);
  const [managementForm, setManagementForm] = useState(EMPTY_MANAGEMENT_MEMBER);
  const [managementErrors, setManagementErrors] = useState({});
  const [savingManagement, setSavingManagement] = useState(false);
  const [uploadingManagementPhoto, setUploadingManagementPhoto] = useState(false);

  // Change Password Modal
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordError, setPasswordError] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  // Gallery Create/Edit Modal
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [editingGalleryId, setEditingGalleryId] = useState(null);
  const [galleryForm, setGalleryForm] = useState(EMPTY_GALLERY_ITEM);
  const [galleryErrors, setGalleryErrors] = useState({});
  const [savingGallery, setSavingGallery] = useState(false);
  const [uploadingGalleryPhoto, setUploadingGalleryPhoto] = useState(false);

  // Area Program Create/Edit Modal
  const [areaModalOpen, setAreaModalOpen] = useState(false);
  const [editingAreaId, setEditingAreaId] = useState(null);
  const [areaForm, setAreaForm] = useState(EMPTY_AREA_PROGRAM);
  const [areaErrors, setAreaErrors] = useState({});
  const [savingArea, setSavingArea] = useState(false);
  const [uploadingAreaPhoto, setUploadingAreaPhoto] = useState(false);

  // Delete confirmation (supports member or gallery item)
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const loadHealth = useCallback(async () => {
    try {
      const { ok, payload } = await apiRequest('/api/health');
      if (ok && payload) setHealth(payload);
    } catch {
      setHealth({ ok: false, database: 'disconnected' });
    }
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setAdminUser(null);
    setMembers([]);
    setManagementItems([]);
    setGalleryItems([]);
    setAreaItems([]);
    setEnquiries([]);
  }, []);

  const loadDashboardData = useCallback(
    async (authToken) => {
      setLoadingData(true);
      setDataError('');
      try {
        const [meRes, membersRes, managementRes, galleryRes, areasRes, enquiriesRes] =
          await Promise.all([
            apiRequest('/api/auth/me', { token: authToken }),
            apiRequest('/api/members?all=true', { token: authToken }),
            apiRequest('/api/management?all=true', { token: authToken }),
            apiRequest('/api/gallery?all=true', { token: authToken }),
            apiRequest('/api/areas?all=true', { token: authToken }),
            apiRequest('/api/contact', { token: authToken }),
          ]);

        if (meRes.status === 401 || meRes.status === 403) {
          handleLogout();
          setLoginError('Your session expired. Please sign in again.');
          return;
        }

        if (meRes.ok && meRes.payload?.admin) {
          setAdminUser(meRes.payload.admin);
        }

        if (membersRes.ok && membersRes.payload?.members) {
          setMembers(membersRes.payload.members);
        } else if (membersRes.payload?.message) {
          setDataError(membersRes.payload.message);
        }

        if (managementRes.ok && managementRes.payload?.items) {
          setManagementItems(managementRes.payload.items);
        }

        if (galleryRes.ok && galleryRes.payload?.items) {
          setGalleryItems(galleryRes.payload.items);
        } else if (!dataError && galleryRes.payload?.message) {
          setDataError(galleryRes.payload.message);
        }

        if (areasRes.ok && areasRes.payload?.items) {
          setAreaItems(areasRes.payload.items);
        }

        if (enquiriesRes.ok && enquiriesRes.payload?.enquiries) {
          setEnquiries(enquiriesRes.payload.enquiries);
        }
      } catch {
        setDataError(
          'Unable to connect to the backend server. Ensure backend/server.js is running.'
        );
      } finally {
        setLoadingData(false);
      }
    },
    [handleLogout]
  );

  useEffect(() => {
    loadHealth();
  }, [loadHealth]);

  useEffect(() => {
    if (token) {
      loadDashboardData(token);
    }
  }, [token, loadDashboardData]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const { ok, payload } = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: loginForm,
      });
      if (!ok || !payload?.token) {
        setLoginError(payload?.message || 'Login failed. Please check credentials.');
        return;
      }
      localStorage.setItem(TOKEN_STORAGE_KEY, payload.token);
      setToken(payload.token);
      setAdminUser(payload.admin);
      setLoginForm({ username: '', password: '' });
    } catch {
      setLoginError('Cannot reach the backend server. Start backend/server.js and try again.');
    } finally {
      setLoggingIn(false);
    }
  };

  // Committee Member CRUD handlers
  const openCreateMemberModal = () => {
    setEditingMemberId(null);
    setMemberForm(EMPTY_MEMBER);
    setMemberErrors({});
    setModalOpen(true);
  };

  const openEditMemberModal = (member) => {
    setEditingMemberId(member._id);
    setMemberForm({
      name: member.name || '',
      designation: member.designation || '',
      category: member.category || 'Committee Member',
      location: member.location || '',
      phone: member.phone || '',
      email: member.email || '',
      bio: member.bio || '',
      photoUrl: member.photoUrl || '',
      displayOrder: member.displayOrder ?? 0,
      isActive: member.isActive ?? true,
    });
    setMemberErrors({});
    setModalOpen(true);
  };

  const handleMemberPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      const msg = 'Image size must not exceed 500 KB.';
      setMemberErrors((prev) => ({ ...prev, photoUrl: msg }));
      showToast('error', msg);
      e.target.value = '';
      return;
    }
    setMemberErrors((prev) => ({ ...prev, photoUrl: undefined }));
    setUploadingMemberPhoto(true);
    try {
      const url = await uploadAdminImage(file, token);
      setMemberForm((prev) => ({ ...prev, photoUrl: url }));
      showToast('success', 'Member photo uploaded (max 500 KB).');
    } catch (err) {
      const msg = err.message || 'Could not upload member photo.';
      setMemberErrors((prev) => ({ ...prev, photoUrl: msg }));
      showToast('error', msg);
    } finally {
      setUploadingMemberPhoto(false);
      e.target.value = '';
    }
  };

  const handleSaveMember = async (e) => {
    e.preventDefault();
    setMemberErrors({});
    setSavingMember(true);

    try {
      const isEdit = Boolean(editingMemberId);
      const { ok, payload } = await apiRequest(
        isEdit ? `/api/members/${editingMemberId}` : '/api/members',
        {
          method: isEdit ? 'PUT' : 'POST',
          body: {
            ...memberForm,
            displayOrder: Number(memberForm.displayOrder) || 0,
          },
          token,
        }
      );

      if (!ok) {
        if (payload?.errors) setMemberErrors(payload.errors);
        showToast('error', payload?.message || 'Could not save committee member.');
        return;
      }

      if (isEdit) {
        setMembers((prev) =>
          prev.map((m) => (m._id === editingMemberId ? payload.member : m))
        );
        showToast('success', 'Committee member updated in MongoDB.');
      } else {
        setMembers((prev) => [payload.member, ...prev]);
        showToast('success', 'New committee member added to MongoDB.');
      }
      setModalOpen(false);
    } catch {
      showToast('error', 'Failed to reach backend server.');
    } finally {
      setSavingMember(false);
    }
  };

  const handleToggleMemberActive = async (member) => {
    try {
      const { ok, payload } = await apiRequest(`/api/members/${member._id}`, {
        method: 'PUT',
        body: {
          name: member.name,
          designation: member.designation,
          category: member.category,
          location: member.location,
          phone: member.phone,
          email: member.email,
          bio: member.bio,
          photoUrl: member.photoUrl,
          displayOrder: member.displayOrder,
          isActive: !member.isActive,
        },
        token,
      });

      if (ok && payload?.member) {
        setMembers((prev) => prev.map((m) => (m._id === member._id ? payload.member : m)));
        showToast(
          'success',
          `${payload.member.name} is now ${payload.member.isActive ? 'Active' : 'Hidden'}.`
        );
      } else {
        showToast('error', payload?.message || 'Failed to update status.');
      }
    } catch {
      showToast('error', 'Network error while updating status.');
    }
  };

  // Gallery CRUD handlers
  const openCreateGalleryModal = () => {
    setEditingGalleryId(null);
    setGalleryForm(EMPTY_GALLERY_ITEM);
    setGalleryErrors({});
    setGalleryModalOpen(true);
  };

  const openEditGalleryModal = (item) => {
    setEditingGalleryId(item._id);
    setGalleryForm({
      image: item.image || '',
      displayOrder: item.displayOrder ?? 0,
      isDocumentedPhoto: item.isDocumentedPhoto ?? true,
      isActive: item.isActive ?? true,
    });
    setGalleryErrors({});
    setGalleryModalOpen(true);
  };

  const handleGalleryPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      const msg = 'Image size must not exceed 500 KB.';
      setGalleryErrors((prev) => ({ ...prev, image: msg }));
      showToast('error', msg);
      e.target.value = '';
      return;
    }
    setGalleryErrors((prev) => ({ ...prev, image: undefined }));
    setUploadingGalleryPhoto(true);
    try {
      const url = await uploadAdminImage(file, token);
      setGalleryForm((prev) => ({ ...prev, image: url, isDocumentedPhoto: true }));
      showToast('success', 'Gallery image uploaded (max 500 KB).');
    } catch (err) {
      const msg = err.message || 'Could not upload gallery image.';
      setGalleryErrors((prev) => ({ ...prev, image: msg }));
      showToast('error', msg);
    } finally {
      setUploadingGalleryPhoto(false);
      e.target.value = '';
    }
  };

  const handleSaveGalleryItem = async (e) => {
    e.preventDefault();
    setGalleryErrors({});
    setSavingGallery(true);

    try {
      const isEdit = Boolean(editingGalleryId);
      const { ok, payload } = await apiRequest(
        isEdit ? `/api/gallery/${editingGalleryId}` : '/api/gallery',
        {
          method: isEdit ? 'PUT' : 'POST',
          body: {
            ...galleryForm,
            displayOrder: Number(galleryForm.displayOrder) || 0,
          },
          token,
        }
      );

      if (!ok) {
        if (payload?.errors) setGalleryErrors(payload.errors);
        showToast('error', payload?.message || 'Could not save gallery image.');
        return;
      }

      if (isEdit) {
        setGalleryItems((prev) =>
          prev.map((item) => (item._id === editingGalleryId ? payload.item : item))
        );
        showToast('success', 'Gallery image updated in MongoDB.');
      } else {
        setGalleryItems((prev) => [payload.item, ...prev]);
        showToast('success', 'New gallery image added to MongoDB.');
      }
      setGalleryModalOpen(false);
    } catch {
      showToast('error', 'Failed to reach backend server.');
    } finally {
      setSavingGallery(false);
    }
  };

  const handleToggleGalleryActive = async (item) => {
    try {
      const { ok, payload } = await apiRequest(`/api/gallery/${item._id}`, {
        method: 'PUT',
        body: {
          title: item.title,
          category: item.category,
          image: item.image,
          illustration: item.illustration,
          caption: item.caption,
          displayOrder: item.displayOrder,
          isDocumentedPhoto: item.isDocumentedPhoto,
          isActive: !item.isActive,
        },
        token,
      });

      if (ok && payload?.item) {
        setGalleryItems((prev) => prev.map((g) => (g._id === item._id ? payload.item : g)));
        showToast(
          'success',
          `Gallery image is now ${payload.item.isActive ? 'Visible' : 'Hidden'}.`
        );
      } else {
        showToast('error', payload?.message || 'Failed to update visibility.');
      }
    } catch {
      showToast('error', 'Network error while updating gallery item.');
    }
  };

  // Area Program CRUD handlers (Regional Area & Working Area)
  const openCreateAreaModal = () => {
    setEditingAreaId(null);
    setAreaForm(EMPTY_AREA_PROGRAM);
    setAreaErrors({});
    setAreaModalOpen(true);
  };

  const openEditAreaModal = (item) => {
    setEditingAreaId(item._id);
    setAreaForm({
      title: item.title || '',
      description: item.description || '',
      area: item.area || 'regional',
      categoryId: item.categoryId || 'vocational',
      photo: item.photo || '',
      displayOrder: item.displayOrder ?? 0,
      isActive: item.isActive ?? true,
    });
    setAreaErrors({});
    setAreaModalOpen(true);
  };

  const handleAreaPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      const msg = 'Image size must not exceed 500 KB.';
      setAreaErrors((prev) => ({ ...prev, photo: msg }));
      showToast('error', msg);
      e.target.value = '';
      return;
    }
    setAreaErrors((prev) => ({ ...prev, photo: undefined }));
    setUploadingAreaPhoto(true);
    try {
      const url = await uploadAdminImage(file, token);
      setAreaForm((prev) => ({ ...prev, photo: url }));
      showToast('success', 'Program photo uploaded (max 500 KB).');
    } catch (err) {
      const msg = err.message || 'Could not upload program photo.';
      setAreaErrors((prev) => ({ ...prev, photo: msg }));
      showToast('error', msg);
    } finally {
      setUploadingAreaPhoto(false);
      e.target.value = '';
    }
  };

  const handleSaveAreaProgram = async (e) => {
    e.preventDefault();
    setAreaErrors({});
    setSavingArea(true);

    try {
      const isEdit = Boolean(editingAreaId);
      const { ok, payload } = await apiRequest(
        isEdit ? `/api/areas/${editingAreaId}` : '/api/areas',
        {
          method: isEdit ? 'PUT' : 'POST',
          body: {
            ...areaForm,
            displayOrder: Number(areaForm.displayOrder) || 0,
          },
          token,
        }
      );

      if (!ok) {
        if (payload?.errors) setAreaErrors(payload.errors);
        showToast('error', payload?.message || 'Could not save area program.');
        return;
      }

      if (isEdit) {
        setAreaItems((prev) =>
          prev.map((item) => (item._id === editingAreaId ? payload.item : item))
        );
        showToast('success', 'Area program updated in MongoDB.');
      } else {
        setAreaItems((prev) => [payload.item, ...prev]);
        showToast('success', 'New area program added to MongoDB.');
      }
      setAreaModalOpen(false);
    } catch {
      showToast('error', 'Failed to reach backend server.');
    } finally {
      setSavingArea(false);
    }
  };

  const handleToggleAreaActive = async (item) => {
    try {
      const { ok, payload } = await apiRequest(`/api/areas/${item._id}`, {
        method: 'PUT',
        body: {
          title: item.title,
          description: item.description,
          area: item.area,
          categoryId: item.categoryId,
          photo: item.photo,
          illustration: item.illustration,
          displayOrder: item.displayOrder,
          isActive: !item.isActive,
        },
        token,
      });

      if (ok && payload?.item) {
        setAreaItems((prev) => prev.map((a) => (a._id === item._id ? payload.item : a)));
        showToast(
          'success',
          `"${payload.item.title}" is now ${payload.item.isActive ? 'Visible' : 'Hidden'}.`
        );
      } else {
        showToast('error', payload?.message || 'Failed to update visibility.');
      }
    } catch {
      showToast('error', 'Network error while updating area program.');
    }
  };

  const openCreateManagementModal = () => {
    setEditingManagementId(null);
    setManagementForm(EMPTY_MANAGEMENT_MEMBER);
    setManagementErrors({});
    setManagementModalOpen(true);
  };

  const openEditManagementModal = (item) => {
    setEditingManagementId(item._id);
    setManagementForm({
      name: item.name || '',
      designation: item.designation || '',
      badge: item.badge || 'Executive Leadership',
      bio: item.bio || '',
      photoUrl: item.photoUrl || '',
      displayOrder: item.displayOrder ?? 0,
      isActive: item.isActive ?? true,
    });
    setManagementErrors({});
    setManagementModalOpen(true);
  };

  const handleManagementPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      const msg = 'Image size must not exceed 500 KB.';
      setManagementErrors((prev) => ({ ...prev, photoUrl: msg }));
      showToast('error', msg);
      e.target.value = '';
      return;
    }
    setManagementErrors((prev) => ({ ...prev, photoUrl: undefined }));
    setUploadingManagementPhoto(true);
    try {
      const url = await uploadAdminImage(file, token);
      setManagementForm((prev) => ({ ...prev, photoUrl: url }));
      showToast('success', 'Management photo uploaded (max 500 KB).');
    } catch (err) {
      const msg = err.message || 'Could not upload management photo.';
      setManagementErrors((prev) => ({ ...prev, photoUrl: msg }));
      showToast('error', msg);
    } finally {
      setUploadingManagementPhoto(false);
      e.target.value = '';
    }
  };

  const handleSaveManagementMember = async (e) => {
    e.preventDefault();
    setManagementErrors({});
    setSavingManagement(true);

    try {
      const isEdit = Boolean(editingManagementId);
      const { ok, payload } = await apiRequest(
        isEdit ? `/api/management/${editingManagementId}` : '/api/management',
        {
          method: isEdit ? 'PUT' : 'POST',
          body: {
            ...managementForm,
            displayOrder: Number(managementForm.displayOrder) || 0,
          },
          token,
        }
      );

      if (!ok) {
        if (payload?.errors) setManagementErrors(payload.errors);
        showToast('error', payload?.message || 'Could not save management member.');
        return;
      }

      if (isEdit) {
        setManagementItems((prev) =>
          prev.map((m) => (m._id === editingManagementId ? payload.item : m))
        );
        showToast('success', 'Management member updated in MongoDB.');
      } else {
        setManagementItems((prev) => [payload.item, ...prev]);
        showToast('success', 'New management member added to MongoDB.');
      }
      setManagementModalOpen(false);
    } catch {
      showToast('error', 'Failed to reach backend server.');
    } finally {
      setSavingManagement(false);
    }
  };

  const handleToggleManagementActive = async (item) => {
    try {
      const { ok, payload } = await apiRequest(`/api/management/${item._id}`, {
        method: 'PUT',
        body: {
          name: item.name,
          designation: item.designation,
          badge: item.badge,
          bio: item.bio,
          photoUrl: item.photoUrl,
          displayOrder: item.displayOrder,
          isActive: !item.isActive,
        },
        token,
      });

      if (ok && payload?.item) {
        setManagementItems((prev) =>
          prev.map((m) => (m._id === item._id ? payload.item : m))
        );
        showToast(
          'success',
          `${payload.item.name} is now ${payload.item.isActive ? 'Visible' : 'Hidden'}.`
        );
      } else {
        showToast('error', payload?.message || 'Failed to update visibility.');
      }
    } catch {
      showToast('error', 'Network error while updating management member.');
    }
  };

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');

    if (passwordForm.newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New password and confirm password do not match.');
      return;
    }

    setSavingPassword(true);
    try {
      const { ok, payload } = await apiRequest('/api/auth/change-password', {
        method: 'POST',
        body: passwordForm,
        token,
      });
      if (!ok) {
        setPasswordError(payload?.message || 'Could not update password.');
        return;
      }
      setPasswordModalOpen(false);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showToast('success', 'Admin login password updated successfully.');
    } catch {
      setPasswordError('Failed to reach backend server.');
    } finally {
      setSavingPassword(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const endpoint =
        deleteTarget.type === 'gallery'
          ? `/api/gallery/${deleteTarget.item._id}`
          : deleteTarget.type === 'area'
            ? `/api/areas/${deleteTarget.item._id}`
            : deleteTarget.type === 'management'
              ? `/api/management/${deleteTarget.item._id}`
              : `/api/members/${deleteTarget.item._id}`;

      const { ok, payload } = await apiRequest(endpoint, {
        method: 'DELETE',
        token,
      });
      if (!ok) {
        showToast('error', payload?.message || 'Could not delete record.');
        return;
      }

      if (deleteTarget.type === 'gallery') {
        setGalleryItems((prev) => prev.filter((g) => g._id !== deleteTarget.item._id));
        showToast('success', 'Gallery image removed from MongoDB and upload folder.');
      } else if (deleteTarget.type === 'area') {
        setAreaItems((prev) => prev.filter((a) => a._id !== deleteTarget.item._id));
        showToast('success', `"${deleteTarget.item.title}" removed from Our Areas.`);
      } else if (deleteTarget.type === 'management') {
        setManagementItems((prev) => prev.filter((m) => m._id !== deleteTarget.item._id));
        showToast('success', `${deleteTarget.item.name} removed from Management.`);
      } else {
        setMembers((prev) => prev.filter((m) => m._id !== deleteTarget.item._id));
        showToast('success', `${deleteTarget.item.name} removed from committee directory.`);
      }
      setDeleteTarget(null);
    } catch {
      showToast('error', 'Network error while deleting record.');
    } finally {
      setDeleting(false);
    }
  };

  const handleEnquiryStatus = async (enquiry) => {
    const nextStatus = enquiry.status === 'reviewed' ? 'new' : 'reviewed';
    const { ok, payload } = await apiRequest(`/api/contact/${enquiry._id}`, {
      method: 'PATCH',
      body: { status: nextStatus },
      token,
    });
    if (ok && payload?.enquiry) {
      setEnquiries((prev) => prev.map((item) => (item._id === enquiry._id ? payload.enquiry : item)));
    }
  };

  const handleDeleteEnquiry = async (id) => {
    const { ok } = await apiRequest(`/api/contact/${id}`, {
      method: 'DELETE',
      token,
    });
    if (ok) {
      setEnquiries((prev) => prev.filter((item) => item._id !== id));
      showToast('success', 'Enquiry deleted.');
    }
  };

  const filteredMembers = members.filter((member) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      !q ||
      member.name.toLowerCase().includes(q) ||
      member.designation.toLowerCase().includes(q) ||
      (member.location || '').toLowerCase().includes(q)
    );
  });

  const filteredManagement = managementItems.filter((item) => {
    const q = managementSearch.trim().toLowerCase();
    return (
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.designation.toLowerCase().includes(q) ||
      (item.badge || '').toLowerCase().includes(q)
    );
  });

  const galleryImagesOnly = galleryItems.filter((item) => Boolean(item.image));

  const filteredAreas = areaItems.filter((item) => {
    const matchesArea = areaTypeFilter === 'All' || item.area === areaTypeFilter;
    const q = areaSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.description || '').toLowerCase().includes(q) ||
      (CATEGORY_LABEL_MAP[item.categoryId] || '').toLowerCase().includes(q);
    return matchesArea && matchesSearch;
  });

  return (
    <>
      <PageMeta
        title="Admin Portal"
        description="Admin portal for GREENS OF SOCIAL SOCIETY to manage committee members, gallery images, and enquiries."
      />

      {/* Compact Admin Header Bar (Shown when authenticated) */}
      {token && (
        <section className="brand-gradient py-5 text-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <ShieldCheck className="h-5 w-5 text-[#83C900]" />
              </div>
              <div>
                <h1 className="font-display text-lg font-bold sm:text-xl">
                  Admin Dashboard
                </h1>
                <p className="text-xs text-white/80">
                  Signed in as{' '}
                  <strong>{adminUser?.username || 'admin@greensofsocialsociety.in'}</strong>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium">
                <Database className="h-3.5 w-3.5 text-[#83C900]" />
                <span>
                  MongoDB:{' '}
                  <strong
                    className={
                      health?.database === 'connected' ? 'text-[#83C900]' : 'text-[#F28C00]'
                    }
                  >
                    {health?.database === 'connected' ? 'Connected' : 'Disconnected'}
                  </strong>
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPasswordError('');
                  setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
                  setPasswordModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white hover:text-[#004D26] cursor-pointer"
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>Change Password</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F28C00] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#d97d00] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </section>
      )}


      {/* Toast */}
      {toast && (
        <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium ${toast.type === 'success'
              ? 'border-[#32A852]/40 bg-[#F4FAF3] text-[#004D26]'
              : 'border-red-300 bg-red-50 text-red-800'
              }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-[#32A852]" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <section className="bg-[#F4FAF3] py-12 min-h-[65vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!token ? (
            /* Login Screen */
            <div className="mx-auto max-w-md rounded-3xl border border-[#006B32]/15 bg-white p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#004D26]">
                Admin Sign In
              </h2>
              <p className="mt-2 text-sm text-[#24352B]/80">
                Sign in with your Admin ID  to manage
                members, management profiles, gallery images, our areas, and enquiries.
              </p>

              <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="admin-user" className="block text-sm font-semibold text-[#004D26]">
                    Admin ID
                  </label>
                  <input
                    id="admin-user"
                    type="email"
                    required
                    value={loginForm.username}
                    onChange={(e) => setLoginForm((p) => ({ ...p, username: e.target.value }))}
                    placeholder="admin@greensofsocialsociety.in"
                    className="mt-1.5 w-full rounded-xl border border-[#006B32]/20 px-4 py-2.5 text-sm outline-none focus:border-[#006B32] focus:ring-2 focus:ring-[#32A852]/25"
                  />
                </div>

                <div>
                  <label htmlFor="admin-pass" className="block text-sm font-semibold text-[#004D26]">
                    Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="admin-pass"
                      type={showLoginPassword ? 'text' : 'password'}
                      required
                      value={loginForm.password}
                      onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                      placeholder="Enter admin password"
                      className="w-full rounded-xl border border-[#006B32]/20 py-2.5 pl-4 pr-11 text-sm outline-none focus:border-[#006B32] focus:ring-2 focus:ring-[#32A852]/25"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                      aria-pressed={showLoginPassword}
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-[#006B32]/70 transition hover:text-[#004D26] cursor-pointer"
                    >
                      {showLoginPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full rounded-full bg-[#006B32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#004D26] disabled:opacity-60 cursor-pointer"
                >
                  {loggingIn ? 'Signing in...' : 'Sign In to Admin Portal'}
                </button>
              </form>
            </div>
          ) : (
            /* Authenticated Admin Workspace */
            <div className="space-y-6">
              {/* Tabs + Refresh + Create */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex flex-wrap rounded-2xl border border-[#006B32]/15 bg-white p-1.5 gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('members')}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${activeTab === 'members'
                      ? 'bg-[#006B32] text-white'
                      : 'text-[#24352B] hover:bg-[#F4FAF3]'
                      }`}
                  >
                    <Users className="h-4 w-4" />
                    <span>Committee Members ({members.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('management')}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${activeTab === 'management'
                      ? 'bg-[#006B32] text-white'
                      : 'text-[#24352B] hover:bg-[#F4FAF3]'
                      }`}
                  >
                    <Award className="h-4 w-4" />
                    <span>Management ({managementItems.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('gallery')}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${activeTab === 'gallery'
                      ? 'bg-[#006B32] text-white'
                      : 'text-[#24352B] hover:bg-[#F4FAF3]'
                      }`}
                  >
                    <Images className="h-4 w-4" />
                    <span>Gallery Images ({galleryItems.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('areas')}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${activeTab === 'areas'
                      ? 'bg-[#006B32] text-white'
                      : 'text-[#24352B] hover:bg-[#F4FAF3]'
                      }`}
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Our Areas ({areaItems.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('enquiries')}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${activeTab === 'enquiries'
                      ? 'bg-[#006B32] text-white'
                      : 'text-[#24352B] hover:bg-[#F4FAF3]'
                      }`}
                  >
                    <Mail className="h-4 w-4" />
                    <span>Enquiries ({enquiries.length})</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      loadHealth();
                      loadDashboardData(token);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#006B32]/20 bg-white px-4 py-2 text-xs font-semibold text-[#004D26] transition hover:bg-[#F4FAF3] cursor-pointer"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>

                  {activeTab === 'members' && (
                    <button
                      type="button"
                      onClick={openCreateMemberModal}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d97d00] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Committee Member</span>
                    </button>
                  )}

                  {activeTab === 'management' && (
                    <button
                      type="button"
                      onClick={openCreateManagementModal}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d97d00] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Management Member</span>
                    </button>
                  )}

                  {activeTab === 'management' && (
                    <div className="space-y-5">
                      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#006B32]/15 bg-white p-4 sm:flex-row sm:items-center">
                        <div className="relative flex-1 max-w-md">
                          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#006B32]/60" />
                          <input
                            type="text"
                            value={managementSearch}
                            onChange={(e) => setManagementSearch(e.target.value)}
                            placeholder="Search by name, designation, or badge..."
                            className="w-full rounded-xl border border-[#006B32]/15 bg-[#F4FAF3]/50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#006B32]"
                          />
                        </div>
                        <p className="text-xs font-medium text-[#24352B]/70">
                          Showing {filteredManagement.length} of {managementItems.length} management
                          profiles
                        </p>
                      </div>

                      {filteredManagement.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-[#006B32]/25 bg-white p-12 text-center">
                          <Award className="mx-auto h-10 w-10 text-[#006B32]/50" />
                          <h3 className="mt-3 font-display text-lg font-bold text-[#004D26]">
                            {managementItems.length === 0
                              ? 'No Management Profiles Found'
                              : 'No Matching Profiles'}
                          </h3>
                          <p className="mt-1 text-sm text-[#24352B]/75">
                            Click &quot;Add Management Member&quot; to add an office bearer or leadership
                            profile.
                          </p>
                        </div>
                      ) : (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                          {filteredManagement.map((item) => (
                            <article
                              key={item._id}
                              className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-2xs transition ${item.isActive ? 'border-[#006B32]/15' : 'border-gray-200 opacity-75'
                                }`}
                            >
                              <div className="relative h-56 bg-[#F4FAF3]">
                                {item.photoUrl ? (
                                  <img
                                    src={getMediaUrl(item.photoUrl)}
                                    alt={item.name}
                                    className="h-full w-full object-cover object-top"
                                  />
                                ) : (
                                  <div className="flex h-full w-full items-center justify-center bg-[#006B32] font-display text-3xl font-bold text-white">
                                    {getInitials(item.name)}
                                  </div>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleToggleManagementActive(item)}
                                  className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-xs cursor-pointer ${item.isActive
                                    ? 'bg-white/95 text-[#006B32]'
                                    : 'bg-gray-900/80 text-white'
                                    }`}
                                >
                                  {item.isActive ? 'Visible' : 'Hidden'}
                                </button>
                              </div>

                              <div className="flex flex-1 flex-col p-5">
                                {item.badge && (
                                  <span className="self-start rounded-full bg-[#F4FAF3] px-2.5 py-0.5 text-[11px] font-semibold text-[#006B32]">
                                    {item.badge}
                                  </span>
                                )}
                                <h3 className="mt-2 font-display text-base font-bold text-[#004D26]">
                                  {item.name}
                                </h3>
                                <p className="text-xs font-semibold text-[#F28C00]">
                                  {item.designation}
                                </p>
                                {item.bio && (
                                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#24352B]/80 line-clamp-3">
                                    {item.bio}
                                  </p>
                                )}

                                <div className="mt-4 flex items-center justify-between border-t border-[#006B32]/10 pt-3">
                                  <span className="text-[11px] text-[#24352B]/60">
                                    Order: {item.displayOrder ?? 0}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => openEditManagementModal(item)}
                                      className="inline-flex items-center gap-1.5 rounded-full border border-[#006B32]/20 px-3.5 py-1.5 text-xs font-semibold text-[#004D26] transition hover:bg-[#F4FAF3] cursor-pointer"
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                      <span>Edit</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setDeleteTarget({ type: 'management', item })}
                                      className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 cursor-pointer"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                      <span>Delete</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </article>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'gallery' && (
                    <button
                      type="button"
                      onClick={openCreateGalleryModal}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d97d00] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Gallery Image</span>
                    </button>
                  )}

                  {activeTab === 'areas' && (
                    <button
                      type="button"
                      onClick={openCreateAreaModal}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d97d00] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Area Program</span>
                    </button>
                  )}
                </div>
              </div>

              {dataError && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-[#F28C00]/40 bg-amber-50 p-4 text-sm text-[#24352B]">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F28C00]" />
                  <span>{dataError}</span>
                </div>
              )}

              {activeTab === 'members' && (
                <div className="space-y-5">
                  {/* Search Filter */}
                  <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#006B32]/15 bg-white p-4 sm:flex-row sm:items-center">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#006B32]/60" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by name, designation, or area..."
                        className="w-full rounded-xl border border-[#006B32]/15 bg-[#F4FAF3]/50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#006B32]"
                      />
                    </div>
                    <p className="text-xs font-medium text-[#24352B]/70">
                      Showing {filteredMembers.length} of {members.length} members
                    </p>
                  </div>

                  {/* Committee Members List */}
                  {filteredMembers.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-[#006B32]/25 bg-white p-12 text-center">
                      <Users className="mx-auto h-10 w-10 text-[#006B32]/50" />
                      <h3 className="mt-3 font-display text-lg font-bold text-[#004D26]">
                        {members.length === 0 ? 'No Committee Members Added Yet' : 'No Matching Members'}
                      </h3>
                      <p className="mt-1 text-sm text-[#24352B]/75">
                        {members.length === 0
                          ? 'Click "Add Committee Member" to create your first MongoDB member record.'
                          : 'Try adjusting your search query.'}
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {filteredMembers.map((member) => (
                        <article
                          key={member._id}
                          className={`flex flex-col rounded-3xl border bg-white p-5 shadow-2xs transition ${member.isActive
                            ? 'border-[#006B32]/15'
                            : 'border-gray-200 opacity-75'
                            }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              {member.photoUrl ? (
                                <img
                                  src={getMediaUrl(member.photoUrl)}
                                  alt={member.name}
                                  className="h-14 w-14 shrink-0 rounded-2xl object-cover object-top ring-1 ring-[#006B32]/20"
                                />
                              ) : (
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#006B32] font-display text-lg font-bold text-white">
                                  {getInitials(member.name)}
                                </div>
                              )}
                              <div>
                                <h3 className="font-display text-base font-bold text-[#004D26]">
                                  {member.name}
                                </h3>
                                <p className="text-xs font-semibold text-[#F28C00]">
                                  {member.designation}
                                </p>
                                {member.location && (
                                  <p className="mt-1 text-xs font-medium text-[#24352B]/80">
                                    Area: {member.location}
                                  </p>
                                )}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleToggleMemberActive(member)}
                              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${member.isActive
                                ? 'bg-[#32A852]/15 text-[#006B32]'
                                : 'bg-gray-100 text-gray-600'
                                }`}
                            >
                              {member.isActive ? 'Active' : 'Hidden'}
                            </button>
                          </div>

                          <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#006B32]/10 pt-3">
                            <button
                              type="button"
                              onClick={() => openEditMemberModal(member)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#006B32]/20 px-3.5 py-1.5 text-xs font-semibold text-[#004D26] transition hover:bg-[#F4FAF3] cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget({ type: 'member', item: member })}
                              className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'management' && (
                <div className="space-y-5">
                  <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#006B32]/15 bg-white p-4 sm:flex-row sm:items-center">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#006B32]/60" />
                      <input
                        type="text"
                        value={managementSearch}
                        onChange={(e) => setManagementSearch(e.target.value)}
                        placeholder="Search by name, designation, or badge..."
                        className="w-full rounded-xl border border-[#006B32]/15 bg-[#F4FAF3]/50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#006B32]"
                      />
                    </div>
                    <p className="text-xs font-medium text-[#24352B]/70">
                      Showing {filteredManagement.length} of {managementItems.length} management
                      profiles
                    </p>
                  </div>

                  {filteredManagement.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-[#006B32]/25 bg-white p-12 text-center">
                      <Award className="mx-auto h-10 w-10 text-[#006B32]/50" />
                      <h3 className="mt-3 font-display text-lg font-bold text-[#004D26]">
                        {managementItems.length === 0
                          ? 'No Management Profiles Found'
                          : 'No Matching Profiles'}
                      </h3>
                      <p className="mt-1 text-sm text-[#24352B]/75">
                        Click &quot;Add Management Member&quot; to add an office bearer or leadership
                        profile.
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredManagement.map((item) => (
                        <article
                          key={item._id}
                          className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-2xs transition ${item.isActive ? 'border-[#006B32]/15' : 'border-gray-200 opacity-75'
                            }`}
                        >
                          <div className="relative h-56 bg-[#F4FAF3]">
                            {item.photoUrl ? (
                              <img
                                src={getMediaUrl(item.photoUrl)}
                                alt={item.name}
                                className="h-full w-full object-cover object-top"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-[#006B32] font-display text-3xl font-bold text-white">
                                {getInitials(item.name)}
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() => handleToggleManagementActive(item)}
                              className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-xs cursor-pointer ${item.isActive
                                ? 'bg-white/95 text-[#006B32]'
                                : 'bg-gray-900/80 text-white'
                                }`}
                            >
                              {item.isActive ? 'Visible' : 'Hidden'}
                            </button>
                          </div>

                          <div className="flex flex-1 flex-col p-5">
                            {item.badge && (
                              <span className="self-start rounded-full bg-[#F4FAF3] px-2.5 py-0.5 text-[11px] font-semibold text-[#006B32]">
                                {item.badge}
                              </span>
                            )}
                            <h3 className="mt-2 font-display text-base font-bold text-[#004D26]">
                              {item.name}
                            </h3>
                            <p className="text-xs font-semibold text-[#F28C00]">
                              {item.designation}
                            </p>
                            {item.bio && (
                              <p className="mt-2 flex-1 text-xs leading-relaxed text-[#24352B]/80 line-clamp-3">
                                {item.bio}
                              </p>
                            )}

                            <div className="mt-4 flex items-center justify-between border-t border-[#006B32]/10 pt-3">
                              <span className="text-[11px] text-[#24352B]/60">
                                Order: {item.displayOrder ?? 0}
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => openEditManagementModal(item)}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#006B32]/20 px-3.5 py-1.5 text-xs font-semibold text-[#004D26] transition hover:bg-[#F4FAF3] cursor-pointer"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteTarget({ type: 'management', item })}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#006B32]/15 bg-white px-5 py-3.5 text-xs text-[#24352B]/75">
                    <span>
                      Gallery displays <strong>images only</strong> (max 500 KB per upload, stored in{' '}
                      <code>backend/upload</code>).
                    </span>
                    <span className="font-semibold text-[#004D26]">
                      {galleryImagesOnly.length} image{galleryImagesOnly.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  {/* Gallery Items Grid */}
                  {galleryImagesOnly.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-[#006B32]/25 bg-white p-12 text-center">
                      <Images className="mx-auto h-10 w-10 text-[#006B32]/50" />
                      <h3 className="mt-3 font-display text-lg font-bold text-[#004D26]">
                        No Gallery Images Found
                      </h3>
                      <p className="mt-1 text-sm text-[#24352B]/75">
                        Click &quot;Add Gallery Image&quot; to upload a photo (max 500 KB).
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {galleryImagesOnly.map((item) => (
                        <article
                          key={item._id}
                          className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-2xs transition ${item.isActive ? 'border-[#006B32]/15' : 'border-gray-200 opacity-75'
                            }`}
                        >
                          <div className="relative h-56 bg-[#F4FAF3]">
                            <img
                              src={getMediaUrl(item.image)}
                              alt="Society gallery"
                              className="h-full w-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => handleToggleGalleryActive(item)}
                              className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-xs cursor-pointer ${item.isActive
                                ? 'bg-white/95 text-[#006B32]'
                                : 'bg-gray-900/80 text-white'
                                }`}
                            >
                              {item.isActive ? 'Visible' : 'Hidden'}
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-[#006B32]/10 p-4">
                            <span className="text-[11px] text-[#24352B]/60">
                              Order: {item.displayOrder ?? 0}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditGalleryModal(item)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#006B32]/20 px-3.5 py-1.5 text-xs font-semibold text-[#004D26] transition hover:bg-[#F4FAF3] cursor-pointer"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget({ type: 'gallery', item })}
                                className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'areas' && (
                <div className="space-y-5">
                  {/* Area Search & Filter */}
                  <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#006B32]/15 bg-white p-4 sm:flex-row sm:items-center">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#006B32]/60" />
                      <input
                        type="text"
                        value={areaSearch}
                        onChange={(e) => setAreaSearch(e.target.value)}
                        placeholder="Search by program title, category, or description..."
                        className="w-full rounded-xl border border-[#006B32]/15 bg-[#F4FAF3]/50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#006B32]"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[{ value: 'All', label: 'All Areas' }, ...AREA_OPTIONS].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setAreaTypeFilter(opt.value)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${areaTypeFilter === opt.value
                            ? 'bg-[#006B32] text-white'
                            : 'bg-[#F4FAF3] text-[#004D26] hover:bg-[#006B32]/10'
                            }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Area Programs Grid */}
                  {filteredAreas.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-[#006B32]/25 bg-white p-12 text-center">
                      <MapPin className="mx-auto h-10 w-10 text-[#006B32]/50" />
                      <h3 className="mt-3 font-display text-lg font-bold text-[#004D26]">
                        {areaItems.length === 0
                          ? 'No Area Programs Found'
                          : 'No Matching Area Programs'}
                      </h3>
                      <p className="mt-1 text-sm text-[#24352B]/75">
                        {areaItems.length === 0
                          ? 'Click "Add Area Program" to create a Regional or Working Area program in MongoDB.'
                          : 'Try adjusting your search or area filter.'}
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredAreas.map((item) => (
                        <article
                          key={item._id}
                          className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-2xs transition ${item.isActive ? 'border-[#006B32]/15' : 'border-gray-200 opacity-75'
                            }`}
                        >
                          <div className="relative h-44 bg-[#F4FAF3]">
                            {item.photo ? (
                              <img
                                src={getMediaUrl(item.photo)}
                                alt={item.title}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <ProgramIllustration
                                type={item.illustration || item.categoryId}
                                className="h-full w-full"
                              />
                            )}
                            <button
                              type="button"
                              onClick={() => handleToggleAreaActive(item)}
                              className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-xs cursor-pointer ${item.isActive
                                ? 'bg-white/95 text-[#006B32]'
                                : 'bg-gray-900/80 text-white'
                                }`}
                            >
                              {item.isActive ? 'Visible' : 'Hidden'}
                            </button>
                          </div>

                          <div className="flex flex-1 flex-col p-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="rounded-full bg-[#F4FAF3] px-2.5 py-0.5 text-[11px] font-semibold text-[#006B32]">
                                {AREA_LABEL_MAP[item.area] || item.area}
                              </span>
                              <span className="text-[11px] font-medium text-[#F28C00]">
                                {CATEGORY_LABEL_MAP[item.categoryId] || item.categoryId}
                              </span>
                            </div>
                            <h3 className="mt-2 font-display text-base font-bold text-[#004D26]">
                              {item.title}
                            </h3>
                            {item.description && (
                              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#24352B]/80 line-clamp-3">
                                {item.description}
                              </p>
                            )}

                            <div className="mt-4 flex items-center justify-between border-t border-[#006B32]/10 pt-3">
                              <span className="text-[11px] text-[#24352B]/60">
                                Order: {item.displayOrder ?? 0}
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => openEditAreaModal(item)}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#006B32]/20 px-3.5 py-1.5 text-xs font-semibold text-[#004D26] transition hover:bg-[#F4FAF3] cursor-pointer"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteTarget({ type: 'area', item })}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'enquiries' && (
                /* Enquiries Tab */
                <div className="space-y-4">
                  {enquiries.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-[#006B32]/25 bg-white p-12 text-center">
                      <Mail className="mx-auto h-10 w-10 text-[#006B32]/50" />
                      <h3 className="mt-3 font-display text-lg font-bold text-[#004D26]">
                        No Enquiries Yet
                      </h3>
                      <p className="mt-1 text-sm text-[#24352B]/75">
                        Messages submitted via the Contact Us page will appear here.
                      </p>
                    </div>
                  ) : (
                    enquiries.map((item) => (
                      <article
                        key={item._id}
                        className="rounded-3xl border border-[#006B32]/15 bg-white p-6 shadow-2xs"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${item.status === 'reviewed'
                                ? 'bg-[#F4FAF3] text-[#006B32]'
                                : 'bg-[#F28C00]/15 text-[#F28C00]'
                                }`}
                            >
                              {item.status}
                            </span>
                            <h3 className="mt-2 font-display text-lg font-bold text-[#004D26]">
                              {item.subject}
                            </h3>
                            <p className="text-xs text-[#24352B]/75">
                              From <strong>{item.fullName}</strong> &bull; {item.phone} &bull;{' '}
                              {item.email}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleEnquiryStatus(item)}
                              className="rounded-full border border-[#006B32]/20 px-3.5 py-1.5 text-xs font-semibold text-[#004D26] hover:bg-[#F4FAF3] cursor-pointer"
                            >
                              {item.status === 'reviewed' ? 'Mark as New' : 'Mark Reviewed'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteEnquiry(item._id)}
                              className="rounded-full border border-red-200 px-3.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        <p className="mt-3 rounded-2xl bg-[#F4FAF3]/70 p-4 text-sm leading-relaxed text-[#24352B]">
                          {item.message}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Add/Edit Committee Member Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#004D26]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="brand-gradient flex items-center justify-between px-6 py-4 text-white">
              <h2 className="font-display text-lg font-bold">
                {editingMemberId ? 'Edit Committee Member' : 'Add Committee Member'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full bg-white/15 p-1.5 hover:bg-white/25 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMember} className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">
                    Full Name <span className="text-[#F28C00]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={memberForm.name}
                    onChange={(e) => setMemberForm((p) => ({ ...p, name: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                  {memberErrors.name && (
                    <p className="mt-1 text-xs text-red-600">{memberErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">
                    Designation <span className="text-[#F28C00]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={memberForm.designation}
                    onChange={(e) =>
                      setMemberForm((p) => ({ ...p, designation: e.target.value }))
                    }
                    placeholder="e.g. Executive Committee Member"
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                  {memberErrors.designation && (
                    <p className="mt-1 text-xs text-red-600">{memberErrors.designation}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">
                    Area / Location
                  </label>
                  <input
                    type="text"
                    value={memberForm.location}
                    onChange={(e) => setMemberForm((p) => ({ ...p, location: e.target.value }))}
                    placeholder="e.g. Auraiya, UP"
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={memberForm.displayOrder}
                    onChange={(e) =>
                      setMemberForm((p) => ({ ...p, displayOrder: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  Photo (Max 500 KB — Upload file or enter URL)
                </label>
                <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={memberForm.photoUrl}
                    onChange={(e) => setMemberForm((p) => ({ ...p, photoUrl: e.target.value }))}
                    placeholder="/upload/... or https://..."
                    className="flex-1 rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                  <label className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#006B32]/25 bg-[#F4FAF3] px-4 py-2.5 text-xs font-semibold text-[#004D26] transition hover:bg-[#006B32] hover:text-white cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadingMemberPhoto ? 'Uploading...' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleMemberPhotoUpload}
                      disabled={uploadingMemberPhoto}
                      className="hidden"
                    />
                  </label>
                </div>
                {memberErrors.photoUrl && (
                  <p className="mt-1 text-xs text-red-600">{memberErrors.photoUrl}</p>
                )}
                {memberForm.photoUrl && (
                  <div className="mt-3 flex items-center gap-3">
                    <img
                      src={getMediaUrl(memberForm.photoUrl)}
                      alt={memberForm.name || 'Member preview'}
                      className="h-16 w-16 rounded-2xl object-cover object-top ring-1 ring-[#006B32]/20"
                    />
                  </div>
                )}
              </div>

              <label className="flex items-center gap-2 text-sm font-medium text-[#004D26] cursor-pointer">
                <input
                  type="checkbox"
                  checked={memberForm.isActive}
                  onChange={(e) => setMemberForm((p) => ({ ...p, isActive: e.target.checked }))}
                  className="h-4 w-4 rounded accent-[#006B32]"
                />
                <span>Display publicly on the Member page</span>
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#24352B] hover:bg-[#F4FAF3] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingMember || uploadingMemberPhoto}
                  className="rounded-full bg-[#006B32] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004D26] disabled:opacity-60 cursor-pointer"
                >
                  {savingMember
                    ? 'Saving...'
                    : editingMemberId
                      ? 'Save Changes'
                      : 'Create Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add/Edit Gallery Image Modal */}
      {galleryModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#004D26]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setGalleryModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="brand-gradient flex items-center justify-between px-6 py-4 text-white">
              <h2 className="font-display text-lg font-bold">
                {editingGalleryId ? 'Edit Gallery Image' : 'Add Gallery Image'}
              </h2>
              <button
                type="button"
                onClick={() => setGalleryModalOpen(false)}
                className="rounded-full bg-white/15 p-1.5 hover:bg-white/25 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGalleryItem} className="space-y-4 p-6">
              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  Image (Max 500 KB — Upload file or enter URL){' '}
                  <span className="text-[#F28C00]">*</span>
                </label>
                <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    required
                    value={galleryForm.image}
                    onChange={(e) => setGalleryForm((p) => ({ ...p, image: e.target.value }))}
                    placeholder="/upload/... or https://..."
                    className="flex-1 rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                  <label className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#006B32]/25 bg-[#F4FAF3] px-4 py-2.5 text-xs font-semibold text-[#004D26] transition hover:bg-[#006B32] hover:text-white cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadingGalleryPhoto ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleGalleryPhotoUpload}
                      disabled={uploadingGalleryPhoto}
                      className="hidden"
                    />
                  </label>
                </div>
                {galleryErrors.image && (
                  <p className="mt-1 text-xs text-red-600">{galleryErrors.image}</p>
                )}

                {galleryForm.image && (
                  <div className="mt-3 overflow-hidden rounded-2xl border border-[#006B32]/15 bg-[#F4FAF3]">
                    <img
                      src={getMediaUrl(galleryForm.image)}
                      alt="Gallery preview"
                      className="h-52 w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  Display Order
                </label>
                <input
                  type="number"
                  value={galleryForm.displayOrder}
                  onChange={(e) =>
                    setGalleryForm((p) => ({ ...p, displayOrder: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                />
              </div>

              <label className="flex items-center gap-2 text-sm font-medium text-[#004D26] cursor-pointer">
                <input
                  type="checkbox"
                  checked={galleryForm.isActive}
                  onChange={(e) => setGalleryForm((p) => ({ ...p, isActive: e.target.checked }))}
                  className="h-4 w-4 rounded accent-[#006B32]"
                />
                <span>Display publicly on the Gallery page</span>
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setGalleryModalOpen(false)}
                  className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#24352B] hover:bg-[#F4FAF3] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingGallery || uploadingGalleryPhoto}
                  className="rounded-full bg-[#006B32] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004D26] disabled:opacity-60 cursor-pointer"
                >
                  {savingGallery
                    ? 'Saving...'
                    : editingGalleryId
                      ? 'Save Changes'
                      : 'Add Image'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add/Edit Area Program Modal */}
      {areaModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#004D26]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setAreaModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="brand-gradient flex items-center justify-between px-6 py-4 text-white">
              <h2 className="font-display text-lg font-bold">
                {editingAreaId ? 'Edit Area Program' : 'Add Area Program'}
              </h2>
              <button
                type="button"
                onClick={() => setAreaModalOpen(false)}
                className="rounded-full bg-white/15 p-1.5 hover:bg-white/25 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAreaProgram} className="space-y-4 p-6">
              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  Program Title <span className="text-[#F28C00]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={areaForm.title}
                  onChange={(e) => setAreaForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Tailoring & Dressmaking or Kabaddi"
                  className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                />
                {areaErrors.title && (
                  <p className="mt-1 text-xs text-red-600">{areaErrors.title}</p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">Area</label>
                  <select
                    value={areaForm.area}
                    onChange={(e) => {
                      const nextArea = e.target.value;
                      setAreaForm((p) => ({
                        ...p,
                        area: nextArea,
                        categoryId:
                          nextArea === 'working'
                            ? 'sports'
                            : nextArea === 'cultural'
                              ? 'cultural'
                              : p.categoryId === 'sports' || p.categoryId === 'cultural'
                                ? 'vocational'
                                : p.categoryId,
                      }));
                    }}
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  >
                    {AREA_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">Category</label>
                  <select
                    value={areaForm.categoryId}
                    onChange={(e) => setAreaForm((p) => ({ ...p, categoryId: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  >
                    {AREA_CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={areaForm.displayOrder}
                    onChange={(e) => setAreaForm((p) => ({ ...p, displayOrder: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  Photo (Max 500 KB — Upload file or enter URL)
                </label>
                <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={areaForm.photo}
                    onChange={(e) => setAreaForm((p) => ({ ...p, photo: e.target.value }))}
                    placeholder="/upload/... or /photos/... or https://..."
                    className="flex-1 rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                  <label className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#006B32]/25 bg-[#F4FAF3] px-4 py-2.5 text-xs font-semibold text-[#004D26] transition hover:bg-[#006B32] hover:text-white cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadingAreaPhoto ? 'Uploading...' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleAreaPhotoUpload}
                      disabled={uploadingAreaPhoto}
                      className="hidden"
                    />
                  </label>
                </div>
                {areaErrors.photo && (
                  <p className="mt-1 text-xs text-red-600">{areaErrors.photo}</p>
                )}

                {areaForm.photo && (
                  <div className="mt-3 overflow-hidden rounded-2xl border border-[#006B32]/15 bg-[#F4FAF3]">
                    <img
                      src={getMediaUrl(areaForm.photo)}
                      alt="Program preview"
                      className="h-44 w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#004D26]">Description</label>
                <textarea
                  rows={3}
                  value={areaForm.description}
                  onChange={(e) => setAreaForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Brief description of the training program..."
                  className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                />
              </div>

              <label className="flex items-center gap-2 text-sm font-medium text-[#004D26] cursor-pointer">
                <input
                  type="checkbox"
                  checked={areaForm.isActive}
                  onChange={(e) => setAreaForm((p) => ({ ...p, isActive: e.target.checked }))}
                  className="h-4 w-4 rounded accent-[#006B32]"
                />
                <span>Display publicly on Our Areas pages</span>
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAreaModalOpen(false)}
                  className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#24352B] hover:bg-[#F4FAF3] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingArea || uploadingAreaPhoto}
                  className="rounded-full bg-[#006B32] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004D26] disabled:opacity-60 cursor-pointer"
                >
                  {savingArea
                    ? 'Saving...'
                    : editingAreaId
                      ? 'Save Changes'
                      : 'Add Program'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#004D26]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-bold text-[#004D26]">
              {deleteTarget.type === 'gallery'
                ? 'Delete Gallery Image?'
                : deleteTarget.type === 'area'
                  ? 'Delete Area Program?'
                  : deleteTarget.type === 'management'
                    ? 'Delete Management Member?'
                    : 'Delete Committee Member?'}
            </h3>
            <p className="mt-2 text-sm text-[#24352B]/80">
              {deleteTarget.type === 'gallery' ? (
                <>
                  Are you sure you want to permanently remove this image from both MongoDB and the
                  upload folder?
                </>
              ) : deleteTarget.type === 'area' ? (
                <>
                  Are you sure you want to permanently remove{' '}
                  <strong>{deleteTarget.item.title}</strong> from MongoDB Our Areas?
                </>
              ) : deleteTarget.type === 'management' ? (
                <>
                  Are you sure you want to permanently remove{' '}
                  <strong>{deleteTarget.item.name}</strong> ({deleteTarget.item.designation}) from
                  Management?
                </>
              ) : (
                <>
                  Are you sure you want to permanently remove{' '}
                  <strong>{deleteTarget.item.name}</strong> ({deleteTarget.item.designation}) from
                  MongoDB?
                </>
              )}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-full px-4 py-2 text-sm font-semibold text-[#24352B] hover:bg-[#F4FAF3] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60 cursor-pointer"
              >
                {deleting
                  ? 'Deleting...'
                  : deleteTarget.type === 'gallery'
                    ? 'Delete Image'
                    : deleteTarget.type === 'area'
                      ? 'Delete Program'
                      : deleteTarget.type === 'management'
                        ? 'Delete Profile'
                        : 'Delete Member'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Management Member Modal */}
      {managementModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#004D26]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setManagementModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="brand-gradient flex items-center justify-between px-6 py-4 text-white">
              <h2 className="font-display text-lg font-bold">
                {editingManagementId ? 'Edit Management Member' : 'Add Management Member'}
              </h2>
              <button
                type="button"
                onClick={() => setManagementModalOpen(false)}
                className="rounded-full bg-white/15 p-1.5 hover:bg-white/25 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveManagementMember} className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">
                    Full Name <span className="text-[#F28C00]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={managementForm.name}
                    onChange={(e) => setManagementForm((p) => ({ ...p, name: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                  {managementErrors.name && (
                    <p className="mt-1 text-xs text-red-600">{managementErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">
                    Designation <span className="text-[#F28C00]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={managementForm.designation}
                    onChange={(e) =>
                      setManagementForm((p) => ({ ...p, designation: e.target.value }))
                    }
                    placeholder="e.g. Founder Chairman (Board of Chairman)"
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                  {managementErrors.designation && (
                    <p className="mt-1 text-xs text-red-600">{managementErrors.designation}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">
                    Badge / Role Label
                  </label>
                  <input
                    type="text"
                    value={managementForm.badge}
                    onChange={(e) => setManagementForm((p) => ({ ...p, badge: e.target.value }))}
                    placeholder="Executive Leadership"
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#004D26]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={managementForm.displayOrder}
                    onChange={(e) =>
                      setManagementForm((p) => ({ ...p, displayOrder: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  Photo (Max 500 KB — Upload file or enter URL)
                </label>
                <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={managementForm.photoUrl}
                    onChange={(e) =>
                      setManagementForm((p) => ({ ...p, photoUrl: e.target.value }))
                    }
                    placeholder="/upload/... or https://..."
                    className="flex-1 rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                  />
                  <label className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#006B32]/25 bg-[#F4FAF3] px-4 py-2.5 text-xs font-semibold text-[#004D26] transition hover:bg-[#006B32] hover:text-white cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadingManagementPhoto ? 'Uploading...' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleManagementPhotoUpload}
                      disabled={uploadingManagementPhoto}
                      className="hidden"
                    />
                  </label>
                </div>
                {managementErrors.photoUrl && (
                  <p className="mt-1 text-xs text-red-600">{managementErrors.photoUrl}</p>
                )}

                {managementForm.photoUrl && (
                  <div className="mt-3 flex items-center gap-3">
                    <img
                      src={getMediaUrl(managementForm.photoUrl)}
                      alt={managementForm.name || 'Management preview'}
                      className="h-20 w-20 rounded-2xl object-cover object-top ring-1 ring-[#006B32]/20"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  Bio / Role Summary
                </label>
                <textarea
                  rows={3}
                  value={managementForm.bio}
                  onChange={(e) => setManagementForm((p) => ({ ...p, bio: e.target.value }))}
                  placeholder="Summary displayed on the Management page..."
                  className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                />
              </div>

              <label className="flex items-center gap-2 text-sm font-medium text-[#004D26] cursor-pointer">
                <input
                  type="checkbox"
                  checked={managementForm.isActive}
                  onChange={(e) =>
                    setManagementForm((p) => ({ ...p, isActive: e.target.checked }))
                  }
                  className="h-4 w-4 rounded accent-[#006B32]"
                />
                <span>Display publicly on the Management page</span>
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setManagementModalOpen(false)}
                  className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#24352B] hover:bg-[#F4FAF3] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingManagement || uploadingManagementPhoto}
                  className="rounded-full bg-[#006B32] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004D26] disabled:opacity-60 cursor-pointer"
                >
                  {savingManagement
                    ? 'Saving...'
                    : editingManagementId
                      ? 'Save Changes'
                      : 'Add Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Admin Password Modal */}
      {passwordModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#004D26]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setPasswordModalOpen(false)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="brand-gradient flex items-center justify-between px-6 py-4 text-white">
              <h2 className="font-display text-lg font-bold">Change Admin Password</h2>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="rounded-full bg-white/15 p-1.5 hover:bg-white/25 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleChangePasswordSubmit} className="space-y-4 p-6">
              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  Current Password <span className="text-[#F28C00]">*</span>
                </label>
                <input
                  type="password"
                  required
                  value={passwordForm.currentPassword}
                  onChange={(e) =>
                    setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  New Password <span className="text-[#F28C00]">*</span>
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={passwordForm.newPassword}
                  onChange={(e) =>
                    setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))
                  }
                  placeholder="Minimum 6 characters"
                  className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#004D26]">
                  Confirm New Password <span className="text-[#F28C00]">*</span>
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={passwordForm.confirmPassword}
                  onChange={(e) =>
                    setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#006B32]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#006B32]"
                />
              </div>

              {passwordError && (
                <div className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{passwordError}</span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#24352B] hover:bg-[#F4FAF3] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPassword}
                  className="rounded-full bg-[#006B32] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004D26] disabled:opacity-60 cursor-pointer"
                >
                  {savingPassword ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
