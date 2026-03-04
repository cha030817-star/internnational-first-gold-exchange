import React, { useState, useEffect } from 'react';
import { 
  Grid2X2, 
  Settings, 
  Edit2, 
  LogOut, 
  Plus, 
  Trash2, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  MessageSquare
} from 'lucide-react';
import { Product, GoldPrice, InternationalPrice, Category, Consultation } from '../types';
import { CATEGORIES } from '../constants';

interface AdminPanelProps {
  onClose: () => void;
  products: Product[];
  prices: GoldPrice[];
  international: InternationalPrice;
  consultations: Consultation[];
  onAddProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  onEditProduct: (id: string, product: Partial<Product>) => Promise<void>;
  onDeleteProduct: (id: string) => Promise<void>;
  onUpdatePrices: (goldPrices: GoldPrice[], international: InternationalPrice) => Promise<void>;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  onClose, 
  products, 
  prices, 
  international, 
  consultations,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onUpdatePrices
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'prices' | 'consultations' | 'settings'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [localPrices, setLocalPrices] = useState<GoldPrice[]>(prices);
  const [localInternational, setLocalInternational] = useState<InternationalPrice>(international);
  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    name: '',
    category: CATEGORIES[0],
    price: 0,
    image: '',
    description: '',
    isNew: false,
    isBest: false
  });

  useEffect(() => {
    setLocalPrices(prices);
  }, [prices]);

  useEffect(() => {
    setLocalInternational(international);
  }, [international]);

  const handlePriceChange = (id: string, field: keyof GoldPrice, value: any) => {
    setLocalPrices(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleInternationalChange = (field: keyof InternationalPrice, value: any) => {
    setLocalInternational(prev => ({ ...prev, [field]: value }));
  };

  const handlePricesSubmit = async () => {
    await onUpdatePrices(localPrices, localInternational);
    alert('시세가 성공적으로 업데이트되었습니다.');
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      await onEditProduct(editingProduct.id, formData);
    } else {
      await onAddProduct(formData);
    }
    setEditingProduct(null);
    setIsAddingProduct(false);
    setFormData({
      name: '',
      category: CATEGORIES[0],
      price: 0,
      image: '',
      description: '',
      isNew: false,
      isBest: false
    });
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      description: product.description || '',
      isNew: product.isNew || false,
      isBest: product.isBest || false
    });
    setIsAddingProduct(true);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 flex flex-col">
        <div className="p-8 border-b border-zinc-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-sm">IF</span>
            </div>
            <span className="font-bold tracking-tight">ADMIN PANEL</span>
          </div>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Management System</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'products' ? 'bg-gold text-black font-bold' : 'text-zinc-400 hover:bg-zinc-900'
            }`}
          >
            <Grid2X2 size={20} /> 제품 관리
          </button>
          <button 
            onClick={() => setActiveTab('prices')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'prices' ? 'bg-gold text-black font-bold' : 'text-zinc-400 hover:bg-zinc-900'
            }`}
          >
            <TrendingUp size={20} /> 시세 관리
          </button>
          <button 
            onClick={() => setActiveTab('consultations')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'consultations' ? 'bg-gold text-black font-bold' : 'text-zinc-400 hover:bg-zinc-900'
            }`}
          >
            <MessageSquare size={20} /> 상담 관리
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'settings' ? 'bg-gold text-black font-bold' : 'text-zinc-400 hover:bg-zinc-900'
            }`}
          >
            <Settings size={20} /> 사이트 설정
          </button>
        </nav>

        <div className="p-4 border-t border-zinc-800 space-y-2">
          <button 
            onClick={onClose}
            className="w-full flex items-center gap-3 px-4 py-3 text-zinc-400 hover:text-gold transition-all"
          >
            <LogOut size={20} /> 홈으로 돌아가기
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-zinc-950 p-12">
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-6">
            <button 
              onClick={onClose}
              className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-gold transition-all"
              title="홈으로 돌아가기"
            >
              <LogOut size={20} />
            </button>
            <div>
              <h2 className="text-3xl font-light capitalize">
                {activeTab === 'products' && '제품 관리'}
                {activeTab === 'prices' && '시세 관리'}
                {activeTab === 'consultations' && '상담 관리'}
                {activeTab === 'settings' && '사이트 설정'}
              </h2>
              <p className="text-zinc-500">시스템의 데이터를 실시간으로 관리합니다.</p>
            </div>
          </div>
          
          {activeTab === 'products' && !isAddingProduct && (
            <button 
              onClick={() => {
                setEditingProduct(null);
                setFormData({
                  name: '',
                  category: CATEGORIES[0],
                  price: 0,
                  image: '',
                  description: '',
                  isNew: false,
                  isBest: false
                });
                setIsAddingProduct(true);
              }}
              className="px-6 py-3 gold-gradient text-black font-bold rounded-xl flex items-center gap-2"
            >
              <Plus size={20} /> 새 제품 추가
            </button>
          )}
        </header>

        {activeTab === 'products' && isAddingProduct && (
          <div className="max-w-2xl bg-zinc-900 border border-zinc-800 p-8 rounded-2xl mb-12">
            <h3 className="text-xl font-bold mb-6">{editingProduct ? '제품 수정' : '새 제품 추가'}</h3>
            <form onSubmit={handleProductSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500 uppercase">제품명</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500 uppercase">카테고리</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value as Category})}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3"
                  >
                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500 uppercase">가격 (원)</label>
                  <input 
                    required
                    type="number" 
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: parseInt(e.target.value)})}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500 uppercase">이미지 URL</label>
                  <input 
                    required
                    type="text" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-zinc-500 uppercase">제품 설명</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 h-32" 
                />
              </div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={formData.isNew}
                    onChange={(e) => setFormData({...formData, isNew: e.target.checked})}
                    className="w-4 h-4 accent-gold" 
                  />
                  <span className="text-sm">신제품 (NEW)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={formData.isBest}
                    onChange={(e) => setFormData({...formData, isBest: e.target.checked})}
                    className="w-4 h-4 accent-gold" 
                  />
                  <span className="text-sm">베스트 (BEST)</span>
                </label>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 py-4 gold-gradient text-black font-bold rounded-xl">
                  {editingProduct ? '수정 완료' : '제품 등록'}
                </button>
                <button 
                  type="button" 
                  onClick={() => setIsAddingProduct(false)}
                  className="px-8 py-4 bg-zinc-800 text-white font-bold rounded-xl"
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'products' && !isAddingProduct && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-widest">
                  <th className="px-6 py-4 font-medium">제품 정보</th>
                  <th className="px-6 py-4 font-medium">카테고리</th>
                  <th className="px-6 py-4 font-medium">가격</th>
                  <th className="px-6 py-4 font-medium text-right">관리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img src={p.image} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-400">{p.category}</td>
                    <td className="px-6 py-4 font-mono">₩{p.price.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => startEdit(p)}
                          className="p-2 text-zinc-500 hover:text-white"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => {
                            if (window.confirm('정말 삭제하시겠습니까?')) {
                              onDeleteProduct(p.id);
                            }
                          }}
                          className="p-2 text-zinc-500 hover:text-red-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'prices' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6">
              <h3 className="text-xl font-medium">국내 시세 수정</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {localPrices.map((price) => (
                  <div key={price.id} className="admin-card space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-bold">{price.name}</span>
                      <select 
                        value={price.change}
                        onChange={(e) => handlePriceChange(price.id, 'change', e.target.value)}
                        className="bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs"
                      >
                        <option value="up">상승 ▲</option>
                        <option value="down">하락 ▼</option>
                        <option value="none">보합 -</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-500 uppercase">살 때 가격</label>
                        <input 
                          type="number" 
                          value={price.buyPrice} 
                          onChange={(e) => handlePriceChange(price.id, 'buyPrice', parseInt(e.target.value))}
                          className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 text-sm" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-500 uppercase">팔 때 가격</label>
                        <input 
                          type="number" 
                          value={price.sellPrice} 
                          onChange={(e) => handlePriceChange(price.id, 'sellPrice', parseInt(e.target.value))}
                          className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 text-sm" 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-medium">국제 시세 및 환율</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="admin-card space-y-2">
                  <label className="text-xs text-zinc-500">국제 금 (USD)</label>
                  <input 
                    type="number" 
                    step="0.01" 
                    value={localInternational.goldUsd} 
                    onChange={(e) => handleInternationalChange('goldUsd', parseFloat(e.target.value))}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded p-2" 
                  />
                </div>
                <div className="admin-card space-y-2">
                  <label className="text-xs text-zinc-500">국제 은 (USD)</label>
                  <input 
                    type="number" 
                    step="0.01" 
                    value={localInternational.silverUsd} 
                    onChange={(e) => handleInternationalChange('silverUsd', parseFloat(e.target.value))}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded p-2" 
                  />
                </div>
                <div className="admin-card space-y-2">
                  <label className="text-xs text-zinc-500">환율 (KRW)</label>
                  <input 
                    type="number" 
                    step="0.1" 
                    value={localInternational.exchangeRate} 
                    onChange={(e) => handleInternationalChange('exchangeRate', parseFloat(e.target.value))}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded p-2" 
                  />
                </div>
              </div>
            </div>

            <button 
              onClick={handlePricesSubmit}
              className="px-8 py-4 gold-gradient text-black font-bold rounded-xl"
            >
              변경사항 저장
            </button>
          </div>
        )}

        {activeTab === 'consultations' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-widest">
                  <th className="px-6 py-4 font-medium">신청자</th>
                  <th className="px-6 py-4 font-medium">연락처</th>
                  <th className="px-6 py-4 font-medium">희망 날짜</th>
                  <th className="px-6 py-4 font-medium">내용</th>
                  <th className="px-6 py-4 font-medium">신청일</th>
                  <th className="px-6 py-4 font-medium text-right">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {consultations.map((c) => (
                  <tr key={c.id} className="hover:bg-zinc-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-white">{c.name}</span>
                        <span className="text-xs text-zinc-500">{c.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-400">{c.phone}</td>
                    <td className="px-6 py-4 text-gold font-medium">{c.preferredDate || '-'}</td>
                    <td className="px-6 py-4 text-zinc-400 max-w-md truncate">{c.content}</td>
                    <td className="px-6 py-4 text-zinc-500 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                        c.status === 'pending' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                      }`}>
                        {c.status === 'pending' ? '대기중' : '완료'}
                      </span>
                    </td>
                  </tr>
                ))}
                {consultations.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-zinc-500">신청된 상담이 없습니다.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-8">
            <div className="space-y-4">
              <h4 className="text-lg font-medium">테마 설정</h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500 uppercase tracking-widest">포인트 컬러</label>
                  <div className="flex items-center gap-3 p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                    <div className="w-6 h-6 bg-gold rounded-full" />
                    <span className="text-sm font-mono">#D4AF37</span>
                  </div>
                </div>
              </div>
            </div>
            <button className="px-8 py-4 gold-gradient text-black font-bold rounded-xl">설정 저장하기</button>
          </div>
        )}
      </main>
    </div>
  );
};
