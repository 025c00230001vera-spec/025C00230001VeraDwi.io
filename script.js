// --- DATA SIMULATION BERDASARKAN SOURCE 11 & 12 ---

const tb_operator = [
    { id: 1, nama: "Budi Santoso", user: "admin01" },
    { id: 2, nama: "Sari Dewi", user: "op_sari" }
];

const tb_biaya_pelayanan = [
    { kd: 'BP001', nama: 'Rawat Inap Kelas I', biaya: 350000, ket: 'Per malam' },
    { kd: 'BP002', nama: 'Rawat Inap Kelas II', biaya: 200000, ket: 'Per malam' },
    { kd: 'BP003', nama: 'Tindakan Operasi Kecil', biaya: 500000, ket: 'Sekali tindakan' },
    { kd: 'BP004', nama: 'Konsultasi Dokter', biaya: 75000, ket: 'Per kunjungan' }
];

const tb_pasien_masuk = [
    { 
        reg: 'REG2024001', nama: 'Andi Wijaya', sex: 'L', umur: 34, 
        tgl_masuk: '2024-07-01', diagnosa: 'Demam Berdarah Dengue (DBD)', 
        status: 'BPJS', penjamin: 'BPJS Kesehatan', id_op: 1 
    },
    { 
        reg: 'REG2024002', nama: 'Siti Rahayu', sex: 'P', umur: 39, 
        tgl_masuk: '2024-07-03', diagnosa: 'Patah Tulang', 
        status: 'Umum', penjamin: 'Pribadi', id_op: 2 
    }
];

const tb_pasien_keluar = [
    { 
        kode: 'KEL2024001', reg: 'REG2024001', tgl_keluar: '2024-07-05', 
        lama: 4, kd_pel: 'BP001', total: 1400000, id_op: 1 
    },
    { 
        kode: 'KEL2024002', reg: 'REG2024002', tgl_keluar: '2024-07-08', 
        lama: 5, kd_pel: 'BP002', total: 1000000, id_op: 2 
    }
];

// --- LOGIC FUNCTIONS ---

function initApp() {
    renderDashboard();
    renderPasienMasuk();
    renderPasienKeluar();
    renderLayanan();
    renderLaporanDetail();
    
    // Set Current Date
    document.getElementById('current-date').innerText = new Date().toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
}

// Navigasi Tab
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('data-target');
        
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
        
        document.getElementById(target).classList.add('active');
        this.classList.add('active');
        document.getElementById('content-title').innerText = this.innerText;
    });
});

// Query Statis Pelayanan (Source 4 Simulation)
function renderDashboard() {
    const statsBody = document.getElementById('body-stats');
    let totalPendapatan = 0;
    
    // Grouping logic (SQL Simulation)
    const stats = tb_biaya_pelayanan.map(pel => {
        const matchingPasien = tb_pasien_keluar.filter(p => p.kd_pel === pel.kd);
        const jumlah = matchingPasien.length;
        const total = matchingPasien.reduce((sum, item) => sum + item.total, 0);
        totalPendapatan += total;
        
        return { nama: pel.nama, jumlah, total };
    }).filter(s => s.jumlah >= 1); // HAVING COUNT >= 1

    statsBody.innerHTML = stats.map(s => `
        <tr>
            <td>${s.nama}</td>
            <td>${s.jumlah} Pasien</td>
            <td>Rp ${s.total.toLocaleString()}</td>
        </tr>
    `).join('');

    document.getElementById('stat-pendapatan').innerText = `Rp ${totalPendapatan.toLocaleString()}`;
    document.getElementById('stat-pasien').innerText = tb_pasien_masuk.length;
}

function renderPasienMasuk() {
    const body = document.getElementById('body-pasien-masuk');
    body.innerHTML = tb_pasien_masuk.map(p => `
        <tr>
            <td><strong>${p.reg}</strong></td>
            <td>${p.nama}</td>
            <td>${p.umur} Th / ${p.sex}</td>
            <td>${p.diagnosa}</td>
            <td>${p.tgl_masuk}</td>
            <td><span class="badge">${p.status}</span></td>
        </tr>
    `).join('');
}

function renderPasienKeluar() {
    const body = document.getElementById('body-pasien-keluar');
    body.innerHTML = tb_pasien_keluar.map(p => `
        <tr>
            <td>${p.kode}</td>
            <td>${p.reg}</td>
            <td>${p.tgl_keluar}</td>
            <td>${p.lama} Hari</td>
            <td>Rp ${p.total.toLocaleString()}</td>
        </tr>
    `).join('');
}

function renderLayanan() {
    const body = document.getElementById('body-layanan');
    body.innerHTML = tb_biaya_pelayanan.map(l => `
        <tr>
            <td>${l.kd}</td>
            <td>${l.nama}</td>
            <td>Rp ${l.biaya.toLocaleString()}</td>
            <td>${l.ket}</td>
        </tr>
    `).join('');
}

// JOIN Query Lengkap (Source 6 Simulation)
function renderLaporanDetail() {
    const body = document.getElementById('body-laporan-lengkap');
    
    const joinedData = tb_pasien_keluar.map(pk => {
        const pm = tb_pasien_masuk.find(p => p.reg === pk.reg);
        const bp = tb_biaya_pelayanan.find(b => b.kd === pk.kd_pel);
        const op = tb_operator.find(o => o.id === pk.id_op);
        
        return `
            <tr>
                <td>${pm.nama}</td>
                <td>${pm.diagnosa}</td>
                <td>${pm.tgl_masuk}</td>
                <td>${pk.tgl_keluar}</td>
                <td>${pk.lama} Hari</td>
                <td>${bp.nama}</td>
                <td><strong>Rp ${pk.total.toLocaleString()}</strong></td>
                <td>${op.nama}</td>
            </tr>
        `;
    }).join('');
    
    body.innerHTML = joinedData;
}

initApp();