'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { TabPanel, Item as TabItem } from 'devextreme-react/tab-panel';
import {
  Form,
  SimpleItem,
  GroupItem,
  Label,
  RequiredRule,
  EmailRule,
} from 'devextreme-react/form';
import { Button } from 'devextreme-react/button';

import {
  getUser,
  createUser,
  updateUser as updateUserAPI,
} from '@/lib/api';
import { addUser, updateUser } from '@/store/slices/usersSlice';
import ToastNotification from '@/components/ToastNotification';

export default function UserFormPage() {
  const router = useRouter();
  const { id } = useParams();
  const dispatch = useDispatch();

  const isNew = id === 'new';

  const userFromRedux = useSelector((state) =>
    state.users.users.find((u) => u.id === Number(id))
  );

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone: '',
    name: { firstname: '', lastname: '' },
    address: {
      city: '',
      street: '',
      number: 0,
      zipcode: '',
      geolocation: { lat: '', long: '' },
    },
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const [toastConfig, setToastConfig] = useState({
    visible: false,
    message: '',
    type: 'info',
  });

  const showToast = (message, type = 'info') => {
    setToastConfig({ visible: true, message, type });
  };

  const hideToast = () => {
    setToastConfig((prev) => ({ ...prev, visible: false }));
  };

  useEffect(() => {
    if (!isNew) loadUser();
  }, [id]);

  const normalizeUser = (user) => ({
    username: user.username || '',
    email: user.email || '',
    password: user.password || '',
    phone: user.phone || '',
    name: {
      firstname: user.name?.firstname || '',
      lastname: user.name?.lastname || '',
    },
    address: {
      city: user.address?.city || '',
      street: user.address?.street || '',
      number: user.address?.number || 0,
      zipcode: user.address?.zipcode || '',
      geolocation: {
        lat: user.address?.geolocation?.lat || '',
        long: user.address?.geolocation?.long || '',
      },
    },
  });

  const loadUser = async () => {
    setLoading(true);
    try {
      const data = userFromRedux
        ? userFromRedux
        : await getUser(Number(id));

      setFormData(normalizeUser(data));
      setFormKey((k) => k + 1);
    } catch {
      showToast('Kullanıcı yüklenemedi', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (
      !formData.username ||
      !formData.email ||
      !formData.name.firstname ||
      !formData.name.lastname
    ) {
      showToast('Zorunlu alanları doldurun', 'warning');
      return;
    }

    setSaving(true);
    try {
      if (isNew) {
        const res = await createUser(formData);
        dispatch(addUser({ ...formData, id: res.id || Date.now() }));
        showToast('Kullanıcı başarıyla eklendi', 'success');
      } else {
        await updateUserAPI(Number(id), formData);
        dispatch(updateUser({ ...formData, id: Number(id) }));
        showToast('Kullanıcı başarıyla güncellendi', 'success');
      }

      router.push('/users');
    } catch {
      showToast('Kaydetme hatası', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-b-2 border-blue-600 rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg">

        <div className="px-8 py-6 border-b">
          <h1 className="text-2xl font-bold">
            {isNew ? 'Yeni Kullanıcı Ekle' : 'Kullanıcı Düzenle'}
          </h1>
          {!isNew && (
            <p className="text-sm text-gray-500 mt-1">ID: #{id}</p>
          )}
        </div>

        <div className="p-8">
          <TabPanel key={formKey} deferRendering={false}>
            <TabItem title="👤 Genel">
              <Form
                formData={formData}
                labelMode="floating"
                colCount={2}
              >
                <GroupItem colSpan={2}>
                  <SimpleItem dataField="username">
                    <Label text="Kullanıcı Adı" />
                    <RequiredRule />
                  </SimpleItem>

                  <SimpleItem dataField="email">
                    <Label text="Email" />
                    <RequiredRule />
                    <EmailRule />
                  </SimpleItem>

                  <SimpleItem
                    dataField="password"
                    editorOptions={{ mode: 'password' }}
                  >
                    <Label text="Şifre" />
                  </SimpleItem>

                  <SimpleItem dataField="phone">
                    <Label text="Telefon" />
                  </SimpleItem>
                </GroupItem>
              </Form>
            </TabItem>

            <TabItem title="📝 İsim">
              <Form formData={formData} colCount={2}>
                <GroupItem colSpan={2}>
                  <SimpleItem dataField="name.firstname">
                    <Label text="Ad" />
                    <RequiredRule />
                  </SimpleItem>

                  <SimpleItem dataField="name.lastname">
                    <Label text="Soyad" />
                    <RequiredRule />
                  </SimpleItem>
                </GroupItem>
              </Form>
            </TabItem>

            <TabItem title="📍 Adres">
              <Form formData={formData} colCount={2}>
                <GroupItem colSpan={2}>
                  <SimpleItem dataField="address.city">
                    <Label text="Şehir" />
                  </SimpleItem>
                  <SimpleItem dataField="address.street">
                    <Label text="Sokak" />
                  </SimpleItem>
                  <SimpleItem dataField="address.number">
                    <Label text="No" />
                  </SimpleItem>
                  <SimpleItem dataField="address.zipcode">
                    <Label text="Posta Kodu" />
                  </SimpleItem>
                  <SimpleItem dataField="address.geolocation.lat">
                    <Label text="Enlem" />
                  </SimpleItem>
                  <SimpleItem dataField="address.geolocation.long">
                    <Label text="Boylam" />
                  </SimpleItem>
                </GroupItem>
              </Form>
            </TabItem>
          </TabPanel>
        </div>

        <div className="px-8 py-4 bg-gray-50 flex justify-end gap-3 rounded-b-xl">
          <Button
            text="İptal"
            stylingMode="outlined"
            onClick={() => router.push('/users')}
          />
          <Button
            text={saving ? 'Kaydediliyor...' : 'Kaydet'}
            type="success"
            onClick={handleSave}
            disabled={saving}
          />
        </div>
      </div>

      <ToastNotification config={toastConfig} onHiding={hideToast} />
    </div>
  );
}
