'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import DataGrid, {
  Column,
  Editing,
  Paging,
  Selection,
  FilterRow,
  HeaderFilter,
  Lookup,
  Toolbar,
  Item,
} from 'devextreme-react/data-grid';
import { SelectBox } from 'devextreme-react/select-box';
import { DateBox } from 'devextreme-react/date-box';
import { Button } from 'devextreme-react/button';

import {
  getOrders,
  getUsers,
  getProducts,
  deleteOrder as deleteOrderAPI,
  createOrder,
  updateOrder as updateOrderAPI,
} from '@/lib/api';

import {
  setOrders,
  addOrder,
  updateOrder,
  deleteOrder,
  setLoading,
} from '@/store/slices/ordersSlice';

import ProductImageModal from '@/components/ProductImageModal';
import Loading from '@/components/Loading';
import ToastNotification from '@/components/ToastNotification';

export default function OrdersPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { orders, loading } = useSelector((state) => state.orders);

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [startDate, setStartDate] = useState(new Date(2019, 0, 1));
  const [endDate, setEndDate] = useState(new Date());
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [toastConfig, setToastConfig] = useState({
    visible: false,
    message: '',
    type: 'info',
  });

  const showToast = (type, message) => {
    setToastConfig({
      visible: true,
      type,
      message,
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    dispatch(setLoading(true));
    try {
      const [ordersData, usersData, productsData] = await Promise.all([
        getOrders(),
        getUsers(),
        getProducts(),
      ]);

      dispatch(setOrders(ordersData));
      setUsers(usersData);
      setProducts(productsData);
    } catch (error) {
      console.error('Veriler yüklenemedi:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

const filterOrders = () => {
  let filtered = orders.map(order => ({
    ...order,
    products: [...(order.products || [])]
  }));

  if (selectedUserId) {
    filtered = filtered.filter(o => o.userId === selectedUserId);
  }

  if (startDate && endDate) {
    filtered = filtered.filter(o => {
      const d = new Date(o.date);
      return d >= startDate && d <= endDate;
    });
  }

  return filtered;
};

  const handleOrderSelect = (e) => {
    if (e.selectedRowsData.length > 0) {
      const order = orders.find(o => o.id === e.selectedRowsData[0].id);
      setSelectedOrder(order);
    } else {
      setSelectedOrder(null);
    }
  };

  const handleShowProductImage = (product) => {
    if (product && product.image) {
      setSelectedProduct(product);
      setImageModalVisible(true);
    }
  };

  const handleOrderInitNewRow = (e) => {
    e.data.date = new Date().toISOString();
    e.data.products = [];
  };

  const handleOrderRowInserted = async (e) => {
    try {
      const newOrderData = {
        userId: e.data.userId,
        date: e.data.date || new Date().toISOString(),
        products: [],
      };

      const newOrder = await createOrder(newOrderData);

      dispatch(addOrder({
        id: newOrder.id,
        ...newOrderData,
      }));

      showToast('success', 'Sipariş başarıyla eklendi');
    } catch (error) {
      console.error(error);
      showToast('error', 'Sipariş eklenemedi');
    }
  };

  const handleOrderRowUpdated = async (e) => {
    try {
      await updateOrderAPI(e.key, e.data);
      dispatch(updateOrder(e.data));

      if (selectedOrder?.id === e.key) {
        setSelectedOrder(e.data);
      }

      showToast('success', 'Sipariş başarıyla güncellendi');
    } catch (error) {
      console.error(error);
      showToast('error', 'Sipariş güncellenemedi');
    }
  };

  const handleOrderRowRemoved = async (e) => {
    try {
      await deleteOrderAPI(e.data.id);
      dispatch(deleteOrder(e.data.id));

      if (selectedOrder?.id === e.data.id) {
        setSelectedOrder(null);
      }

      showToast('success', 'Sipariş başarıyla silindi');
    } catch (error) {
      console.error(error);
      showToast('error', 'Sipariş silinemedi');
    }
  };

  const handleProductInitNewRow = (e) => {
    e.data.quantity = 1;
  };

  const handleProductRowInserted = async (e) => {
    if (!selectedOrder) return;

    const updatedOrder = {
      ...selectedOrder,
      products: [
        ...selectedOrder.products,
        { productId: e.data.productId, quantity: e.data.quantity || 1 },
      ],
    };

    try {
      await updateOrderAPI(selectedOrder.id, updatedOrder);
      dispatch(updateOrder(updatedOrder));
      setSelectedOrder(updatedOrder);
      showToast('success', 'Ürün başarıyla eklendi');
    } catch {
      showToast('error', 'Ürün eklenemedi');
    }
  };

  const handleProductRowUpdated = async (e) => {
    if (!selectedOrder) return;

    const oldProductId = parseInt(e.key.split('_')[1]);

    const updatedProducts = selectedOrder.products
      .filter((p) => p.productId !== oldProductId)
      .concat({
        productId: e.data.productId,
        quantity: e.data.quantity,
      });

    const updatedOrder = { ...selectedOrder, products: updatedProducts };

    try {
      await updateOrderAPI(selectedOrder.id, updatedOrder);
      dispatch(updateOrder(updatedOrder));
      setSelectedOrder(updatedOrder);
      showToast('success', 'Ürün başarıyla güncellendi');
    } catch {
      showToast('error', 'Ürün güncellenemedi');
    }
  };

  const handleProductRowRemoved = async (e) => {
    if (!selectedOrder) return;

    const updatedOrder = {
      ...selectedOrder,
      products: selectedOrder.products.filter(
        (p) => p.productId !== e.data.productId
      ),
    };

    try {
      await updateOrderAPI(selectedOrder.id, updatedOrder);
      dispatch(updateOrder(updatedOrder));
      setSelectedOrder(updatedOrder);
      showToast('success', 'Ürün başarıyla silindi');
    } catch {
      showToast('error', 'Ürün silinemedi');
    }
  };

  const getProductDetails = (productId) =>
    products.find((p) => p.id === productId);

  const getOrderProducts = () =>
    selectedOrder
      ? selectedOrder.products.map((item, index) => {
          const product = getProductDetails(item.productId);
          return {
            _id: `${selectedOrder.id}_${item.productId}_${index}`,
            productId: item.productId,
            quantity: item.quantity,
            title: product?.title || '',
            price: product?.price || 0,
            image: product?.image || '',
            totalPrice: (product?.price || 0) * item.quantity,
            product,
          };
        })
      : [];

  const getUserName = (userId) => {
    const user = users.find((u) => u.id === userId);
    return user ? `${user.name.firstname} ${user.name.lastname}` : 'Bilinmeyen';
  };

  if (loading) return <Loading message="Yükleniyor..." />;

  return (
  <>
      <ToastNotification
        config={toastConfig}
        onHiding={() =>
          setToastConfig((prev) => ({ ...prev, visible: false }))
        }
      />
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Sipariş Yönetimi
        </h1>

        <div className="mb-4 text-sm text-gray-600">
          Toplam {orders.length} sipariş
        </div>

        <div className="mb-4 flex gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Başlangıç Tarihi
            </label>
            <DateBox
              value={startDate}
              onValueChanged={(e) => setStartDate(e.value)}
              displayFormat="dd/MM/yyyy"
              width={150}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bitiş Tarihi
            </label>
            <DateBox
              value={endDate}
              onValueChanged={(e) => setEndDate(e.value)}
              displayFormat="dd/MM/yyyy"
              width={150}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kullanıcı
            </label>
            <SelectBox
              dataSource={users}
              displayExpr={(item) =>
                item ? `${item.name.firstname} ${item.name.lastname}` : ''
              }
              valueExpr="id"
              value={selectedUserId}
              onValueChanged={(e) => setSelectedUserId(e.value)}
              placeholder="Tüm Kullanıcılar"
              showClearButton={true}
              width={200}
            />
          </div>
        </div>

        <DataGrid
          dataSource={filterOrders()}
          keyExpr="id"
          showBorders={true}
          columnAutoWidth={true}
          rowAlternationEnabled={true}
          hoverStateEnabled={true}
          onSelectionChanged={handleOrderSelect}
          onInitNewRow={handleOrderInitNewRow}
          onRowInserted={handleOrderRowInserted}
          onRowUpdated={handleOrderRowUpdated}
          onRowRemoved={handleOrderRowRemoved}
        >
          <Selection mode="single" />
          <FilterRow visible={true} />
          <HeaderFilter visible={true} />
          <Paging enabled={true} defaultPageSize={5} />
          
          <Editing
            mode="row"
            allowAdding={true}
            allowUpdating={true}
            allowDeleting={true}
            useIcons={true}
          />

          <Toolbar>
            <Item name="addRowButton" />
          </Toolbar>

          <Column dataField="id" caption="Sipariş ID" width={100} allowEditing={false} />
          <Column 
            dataField="userId" 
            caption="Kullanıcı" 
            calculateDisplayValue={(data) => getUserName(data.userId)}
          >
            <Lookup
              dataSource={users}
              valueExpr="id"
              displayExpr={(item) => item ? `${item.name.firstname} ${item.name.lastname}` : ''}
            />
          </Column>
          <Column
            dataField="date"
            caption="Tarih"
            dataType="date"
            format="dd/MM/yyyy"
          />
          <Column
            caption="Ürün Sayısı"
            calculateCellValue={(data) => data.products?.length || 0}
            allowEditing={false}
          />
        </DataGrid>

        {selectedOrder && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Sipariş Detayları (Sipariş ID: {selectedOrder.id})
            </h2>

            <DataGrid
              dataSource={getOrderProducts()}
              keyExpr="_id"
              showBorders={true}
              columnAutoWidth={true}
              rowAlternationEnabled={true}
              hoverStateEnabled={true}
              onInitNewRow={handleProductInitNewRow}
              onRowInserted={handleProductRowInserted}
              onRowUpdated={handleProductRowUpdated}
              onRowRemoved={handleProductRowRemoved}
            >
              <Paging enabled={true} defaultPageSize={5} />
              
              <Editing
                mode="row"
                allowAdding={true}
                allowUpdating={true}
                allowDeleting={true}
                useIcons={true}
              />

              <Toolbar>
                <Item name="addRowButton" />
              </Toolbar>

              <Column 
                dataField="productId" 
                caption="Ürün ID" 
                width={100}
              >
                <Lookup
                  dataSource={products}
                  valueExpr="id"
                  displayExpr="id"
                />
              </Column>
              <Column 
                dataField="title" 
                caption="Ürün Adı" 
                allowEditing={false}
              />
              <Column
                dataField="price"
                caption="Birim Fiyat"
                dataType="number"
                format="currency"
                allowEditing={false}
              />
              <Column 
                dataField="quantity" 
                caption="Miktar" 
                dataType="number"
              />
              <Column
                dataField="totalPrice"
                caption="Toplam"
                dataType="number"
                format="currency"
                allowEditing={false}
              />
              <Column
                caption="Resim"
                width={100}
                cellRender={(cellData) => (
                  <Button
                    text="Resim"
                    type="default"
                    stylingMode="outlined"
                    onClick={() => handleShowProductImage(cellData.data.product)}
                    disabled={!cellData.data.product}
                  />
                )}
              />
            </DataGrid>
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductImageModal
          visible={imageModalVisible}
          onHiding={() => {
            setImageModalVisible(false);
            setSelectedProduct(null);
          }}
          imageUrl={selectedProduct.image}
          title={selectedProduct.title}
        />
      )}
    </div>
    </>
  );
}