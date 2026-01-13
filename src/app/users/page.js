'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import DataGrid, {
  Column,
  Paging,
  FilterRow,
  HeaderFilter,
  Toolbar,
  Item,
} from 'devextreme-react/data-grid';
import { Button } from 'devextreme-react/button';
import { getUsers, deleteUser as deleteUserAPI } from '@/lib/api';
import { setUsers, deleteUser, setLoading } from '@/store/slices/usersSlice';
import { confirm } from 'devextreme/ui/dialog';
import { loadUsersFromStorage } from '@/lib/usersStorage';
import Loading from '@/components/Loading';

export default function UsersPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state) => state.users);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    dispatch(setLoading(true));
    try {
      const storedUsers = loadUsersFromStorage();

      if (storedUsers && storedUsers.length > 0) {
        dispatch(setUsers(storedUsers));
      } else {
        const data = await getUsers();
        dispatch(setUsers(data));
      }
    } catch (error) {
      console.error('Kullanıcılar yüklenemedi:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleEdit = (e) => {
    router.push(`/users/${e.row.data.id}`);
  };

  const handleDelete = async (e) => {
    const result = await confirm(
      'Bu kullanıcıyı silmek istediğinizden emin misiniz?',
      'Kullanıcı Sil'
    );

    if (result) {
      try {
        await deleteUserAPI(e.row.data.id);
        dispatch(deleteUser(e.row.data.id));
      } catch (error) {
        console.error('Kullanıcı silinemedi:', error);
      }
    }
  };

  const handleAddNew = () => {
    router.push('/users/new');
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Kullanıcı Yönetimi
            </h1>
          </div>
          <Button
            text="Yeni Kullanıcı Ekle"
            icon="plus"
            type="success"
            stylingMode="contained"
            onClick={handleAddNew}
            height={44}
          />
        </div>

        <DataGrid
          dataSource={users}
          keyExpr="id"
          showBorders={true}
          columnAutoWidth={true}
          rowAlternationEnabled={true}
          hoverStateEnabled={true}
        >
          <FilterRow visible={true} />
          <HeaderFilter visible={true} />
          <Paging enabled={true} defaultPageSize={5} />

          <Column dataField="id" caption="ID" width={70} />
          <Column dataField="username" caption="Kullanıcı Adı" />
          <Column dataField="email" caption="Email" />
          <Column dataField="name.firstname" caption="Ad" />
          <Column dataField="name.lastname" caption="Soyad" />
          <Column dataField="phone" caption="Telefon" />
          <Column dataField="address.city" caption="Şehir" />

          <Column
            caption="İşlemler"
            width={120}
            alignment="center"
            cellRender={(cellData) => (
              <div className="flex gap-2 justify-center">
                <Button
                  icon="edit"
                  hint="Düzenle"
                  onClick={() => handleEdit({ row: { data: cellData.data } })}
                  stylingMode="text"
                  type="default"
                />
                <Button
                  icon="trash"
                  hint="Sil"
                  onClick={() => handleDelete({ row: { data: cellData.data } })}
                  stylingMode="text"
                  type="danger"
                />
              </div>
            )}
          />
        </DataGrid>
      </div>
    </div>
  );
}