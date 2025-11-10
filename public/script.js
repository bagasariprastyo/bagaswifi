// public/script.js

// --- FUNGSI UMUM ---
const API_URL = window.location.origin + '/api';

// Fungsi untuk memformat angka ke format Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID').format(angka);
}

// --- FUNGSI PELANGGAN ---

// Menampilkan data pelanggan ke tabel
async function renderCustomers() {
    const tbody = document.getElementById('customerTableBody');
    tbody.innerHTML = '';
    
    const searchTerm = document.getElementById('searchCustomer').value.toLowerCase();
    
    try {
        let customers = await fetch(`${API_URL}/customers`).then(res => res.json());
        
        customers = customers.filter(cust => cust.name.toLowerCase().includes(searchTerm));
        
        const today = new Date();
        const currentDay = today.getDate();

        customers.forEach(customer => {
            const row = document.createElement('tr');
            
            let statusBadge = '';
            let actionButtons = '';
            
            const lastPaidDate = new Date(customer.lastPaidDate);
            const isPaidThisMonth = lastPaidDate.getMonth() === today.getMonth() && lastPaidDate.getFullYear() === today.getFullYear();

            if (isPaidThisMonth) {
                statusBadge = '<span class="badge bg-success">Lunas</span>';
                actionButtons = `
                    <button class="btn btn-sm btn-warning" onclick="editCustomer('${customer._id}')"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-danger" onclick="deleteCustomer('${customer._id}')"><i class="bi bi-trash"></i></button>
                `;
            } else {
                const isOverdue = currentDay > customer.dueDate;
                statusBadge = `<span class="badge ${isOverdue ? 'bg-danger' : 'bg-warning'}">${isOverdue ? 'Belum Bayar (Lewat)' : 'Belum Bayar'}</span>`;
                actionButtons = `
                    <button class="btn btn-sm btn-success" onclick="markAsPaid('${customer._id}')"><i class="bi bi-check-circle"></i> Lunas</button>
                    <button class="btn btn-sm btn-info text-white" onclick="sendReminder('${customer.phone}')"><i class="bi bi-whatsapp"></i> Ingatkan</button>
                    <button class="btn btn-sm btn-warning" onclick="editCustomer('${customer._id}')"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-danger" onclick="deleteCustomer('${customer._id}')"><i class="bi bi-trash"></i></button>
                `;
            }

            row.innerHTML = `
                <td>${customer.name}</td>
                <td>${customer.phone}</td>
                <td>${customer.dueDate}</td>
                <td>Rp ${formatRupiah(customer.billAmount)}</td>
                <td>${statusBadge}</td>
                <td>${actionButtons}</td>
            `;
            tbody.appendChild(row);
        });
        updateSummary();
    } catch (error) {
        console.error('Gagal memuat data pelanggan:', error);
        alert('Gagal memuat data pelanggan. Coba refresh halaman.');
    }
}

// Membuka modal untuk menambah pelanggan
function openAddCustomerModal() {
    document.getElementById('customerModalTitle').innerText = 'Tambah Pelanggan Baru';
    document.getElementById('customerForm').reset();
    document.getElementById('customerId').value = '';
}

// Menyimpan data pelanggan (baru atau edit)
async function saveCustomer() {
    const id = document.getElementById('customerId').value;
    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const dueDate = parseInt(document.getElementById('dueDate').value);
    const billAmount = parseInt(document.getElementById('billAmount').value);

    if (!name || !phone || !dueDate || !billAmount) {
        alert('Semua field harus diisi!');
        return;
    }

    const customerData = { name, phone, dueDate, billAmount };

    try {
        if (id) {
            // Mode Edit
            await fetch(`${API_URL}/customers/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(customerData)
            });
        } else {
            // Mode Tambah
            await fetch(`${API_URL}/customers`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(customerData)
            });
        }
        
        saveData(); // Ini tetap dipanggil untuk update summary, tapi tidak lagi menyimpan ke localStorage
        renderCustomers();
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('customerModal'));
        modal.hide();
    } catch (error) {
        console.error('Gagal menyimpan pelanggan:', error);
        alert('Gagal menyimpan data pelanggan.');
    }
}

// Mengedit data pelanggan
async function editCustomer(id) {
    try {
        const customer = await fetch(`${API_URL}/customers/${id}`).then(res => res.json());
        document.getElementById('customerModalTitle').innerText = 'Edit Pelanggan';
        document.getElementById('customerId').value = customer._id;
        document.getElementById('customerName').value = customer.name;
        document.getElementById('customerPhone').value = customer.phone;
        document.getElementById('dueDate').value = customer.dueDate;
        document.getElementById('billAmount').value = customer.billAmount;

        const modal = new bootstrap.Modal(document.getElementById('customerModal'));
        modal.show();
    } catch (error) {
        console.error('Gagal mengambil data pelanggan:', error);
        alert('Gagal mengambil data pelanggan untuk diedit.');
    }
}

// Menghapus pelanggan
async function deleteCustomer(id) {
    if (confirm('Apakah Anda yakin ingin menghapus pelanggan ini?')) {
        try {
            await fetch(`${API_URL}/customers/${id}`, { method: 'DELETE' });
            renderCustomers();
        } catch (error) {
            console.error('Gagal menghapus pelanggan:', error);
            alert('Gagal menghapus pelanggan.');
        }
    }
}

// Menandai pelanggan sudah bayar
async function markAsPaid(id) {
    // Kita update field lastPaidDate dengan tanggal hari ini
    try {
        await fetch(`${API_URL}/customers/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lastPaidDate: new Date() })
        });
        renderCustomers();
    } catch (error) {
        console.error('Gagal memperbarui status pembayaran:', error);
        alert('Gagal memperbarui status pembayaran.');
    }
}

// Mengirim pengingat via WhatsApp
function sendReminder(phone) {
    const message = encodeURIComponent("Wifi nggih. Tagihan wifi Anda belum terbayar. Mohon segera melakukan pembayaran. Terima kasih.");
    window.open(`https://wa.me/62${phone.substring(1)}?text=${message}`, '_blank');
}

// --- FUNGSI VOUCHER ---

async function renderVouchers() {
    const tbody = document.getElementById('voucherTableBody');
    tbody.innerHTML = '';
    
    try {
        const vouchers = await fetch(`${API_URL}/vouchers`).then(res => res.json());

        vouchers.forEach(voucher => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${new Date(voucher.date).toLocaleDateString('id-ID')}</td>
                <td>${voucher.type}</td>
                <td>Rp ${formatRupiah(voucher.price)}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteVoucher('${voucher._id}')"><i class="bi bi-trash"></i></button>
                </td>
            `;
            tbody.appendChild(row);
        });
        updateSummary();
    } catch (error) {
        console.error('Gagal memuat data voucher:', error);
        alert('Gagal memuat data voucher.');
    }
}

// Menambah penjualan voucher
document.getElementById('voucherForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const newVoucher = {
        type: document.getElementById('voucherType').value,
        price: parseInt(document.getElementById('voucherPrice').value),
        date: document.getElementById('voucherDate').value
    };
    
    try {
        await fetch(`${API_URL}/vouchers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newVoucher)
        });
        
        renderVouchers();
        this.reset();
        document.getElementById('voucherDate').value = new Date().toISOString().split('T')[0];
    } catch (error) {
        console.error('Gagal menambah voucher:', error);
        alert('Gagal menambah penjualan voucher.');
    }
});

// Menghapus data voucher
async function deleteVoucher(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data penjualan ini?')) {
        try {
            await fetch(`${API_URL}/vouchers/${id}`, { method: 'DELETE' });
            renderVouchers();
        } catch (error) {
            console.error('Gagal menghapus voucher:', error);
            alert('Gagal menghapus voucher.');
        }
    }
}

// --- FUNGSI RINGKASAN ---
async function updateSummary() {
    const today = new Date();
    let unpaidCount = 0;
    let totalMonthlyIncome = 0;

    try {
        const customers = await fetch(`${API_URL}/customers`).then(res => res.json());
        const vouchers = await fetch(`${API_URL}/vouchers`).then(res => res.json());

        customers.forEach(customer => {
            const lastPaidDate = new Date(customer.lastPaidDate);
            const isPaidThisMonth = lastPaidDate.getMonth() === today.getMonth() && lastPaidDate.getFullYear() === today.getFullYear();
            
            if (!isPaidThisMonth) {
                unpaidCount++;
            } else {
                totalMonthlyIncome += customer.billAmount;
            }
        });

        const voucherIncomeThisMonth = vouchers
            .filter(v => new Date(v.date).getMonth() === today.getMonth() && new Date(v.date).getFullYear() === today.getFullYear())
            .reduce((sum, v) => sum + v.price, 0);

        document.getElementById('totalCustomers').innerText = customers.length;
        document.getElementById('unpaidCustomers').innerText = unpaidCount;
        document.getElementById('totalIncome').innerText = formatRupiah(totalMonthlyIncome + voucherIncomeThisMonth);
    } catch (error) {
        console.error('Gagal memperbarui ringkasan:', error);
    }
}

// Fungsi saveData() tidak lagi diperlukan untuk menyimpan ke localStorage, tapi kita biarkan agar tidak error.
function saveData() {
    // Tidak melakukan apa-apa, karena data sudah disimpan ke DB melalui API
}


// --- INISIALISASI HALAMAN ---
document.addEventListener('DOMContentLoaded', function() {
    renderCustomers();
    renderVouchers();
    
    document.getElementById('voucherDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('searchCustomer').addEventListener('input', renderCustomers);
});