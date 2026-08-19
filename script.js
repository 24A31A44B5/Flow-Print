// --- 1. DATA & CONFIG ---
const studentDatabase = {
    "24A31A44B5": { "Name": "M. Varun Eswar", "Father Name": "M. Nagu", "Phone Number": "6303470859", "Door Number": "12-1", "Street": "Velpula Street", "City": "Vizag", "Roll Number": "24A31A44B5", "Pincode": "533003" },
    "24A31A44C6": { "Name": "S. V. Siva Shankar Reddy", "Father Name": "Mukesh Ambani", "Phone Number": "6776543210", "Door Number": "Flat 4B", "Street": "Bourbon Street", "City": "Delhi", "Roll Number": "24A31A44C6", "Pincode": "110001" },
    "24A31A44A0": { "Name": "B. Sathish", "Father Name": "P. Srinivasa Rao", "Phone Number": "9876543210", "Door Number": "45-2A", "Street": "Gandhi Road", "City": "Hyderabad", "Roll Number": "24A31A44D7", "Pincode": "500001" },
    "24A31A44A2": { "Name": "D. Vivek", "Father Name": "K. Ramesh", "Phone Number": "8765432109", "Door Number": "10-4-3", "Street": "Temple Street", "City": "Chennai", "Roll Number": "24A31A44E8", "Pincode": "600017" },
    "24A31A44B7": { "Name": "M.V.V.V. Prasad", "Father Name": "B. Sharath", "Phone Number": "7654321098", "Door Number": "Villa 12", "Street": "MG Road", "City": "Bangalore", "Roll Number": "24A31A44F9", "Pincode": "560001" },
    "24A31A4498": { "Name": "B. Poseswara Rao", "Father Name": "T. Venkatesh", "Phone Number": "9988776655", "Door Number": "302/B", "Street": "Lake View Colony", "City": "Mumbai", "Roll Number": "24A31A44G0", "Pincode": "400050" },
    "24A31A44D1": { "Name": "V. Vijay Kumar", "Father Name": "N. Sunil", "Phone Number": "8899001122", "Door Number": "Block C, 501", "Street": "Park Avenue", "City": "Pune", "Roll Number": "24A31A44H1", "Pincode": "411014" },
    "24A31A44H8": { "Name": "M. Hardik", "Father Name": "G. Mohan", "Phone Number": "7766554433", "Door Number": "7-89", "Street": "Main Bazaar", "City": "Vijayawada", "Roll Number": "24A31A44I2", "Pincode": "520002" }
};

const DEFAULT_OPTIONS = ["Name", "Father Name", "Phone Number", "Door Number", "Street", "City", "Roll Number", "Pincode"];

let allTemplates = JSON.parse(localStorage.getItem('docuPro_templates')) || [];
let wizardData = { name: '', fields: [] };
let activeTemplate = null;
let fieldCounter = 0;
let pendingSlipsQueue = [];

// --- 2. CORE NAVIGATION ---
function showSection(id) {
    document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
    const target = document.getElementById(id);
    if(target) {
        target.classList.remove('hidden');
        target.classList.add('fade-in');
    }
    
    if(['homeScreen', 'savedTemplatesList', 'useModeScreen', 'wizardStep1', 'wizardStep2'].includes(id)) {
        document.getElementById('slipsContainer').innerHTML = "";
        document.getElementById('printBtn').classList.add('hidden');
    }
}

// --- 3. SEQUENTIAL WIZARD LOGIC ---
function startNewTemplate() {
    wizardData = { name: '', fields: [] };
    activeTemplate = null;
    document.getElementById('tempNameInput').value = "";
    showSection('wizardStep1');
}

function goToStep2() {
    const name = document.getElementById('tempNameInput').value.trim();
    if(!name) return alert("Please name your template!");
    wizardData.name = name;
    const container = document.getElementById('sequentialFieldsContainer');
    container.innerHTML = "";
    fieldCounter = 0;
    addSequentialField(); 
    showSection('wizardStep2');
}

function addSequentialField() {
    fieldCounter++;
    const container = document.getElementById('sequentialFieldsContainer');
    const fieldDiv = document.createElement('div');
    fieldDiv.className = "field-box fade-in";
    fieldDiv.id = `fieldBox_${fieldCounter}`;
    fieldDiv.innerHTML = `
        <div class="field-header">
            <span>FIELD ${fieldCounter}</span>
            <button onclick="removeField(${fieldCounter})" class="text-red-400 hover:text-red-600 transition-colors"><i class="fa-solid fa-trash-can"></i></button>
        </div>
        <div class="field-body">
            <select class="field-select" onchange="handleSelectChange(this, ${fieldCounter})">
                <option value="" disabled selected>-- Select Field Option --</option>
                ${DEFAULT_OPTIONS.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                <option value="CUSTOM_FIELD">Custom (Write your own)</option>
            </select>
            <div id="customWrapper_${fieldCounter}" class="custom-input-wrapper" style="display:none;">
                <input type="text" placeholder="Enter custom field name..." class="standard-input mt-2 border-dashed">
            </div>
        </div>
    `;
    container.appendChild(fieldDiv);
}

function handleSelectChange(selectEl, id) {
    const customWrapper = document.getElementById(`customWrapper_${id}`);
    customWrapper.style.display = (selectEl.value === "CUSTOM_FIELD") ? "block" : "none";
}

function removeField(id) {
    const el = document.getElementById(`fieldBox_${id}`);
    if(el) el.remove();
}

function goToStep3() {
    const selectedFields = [];
    document.querySelectorAll('.field-box').forEach(box => {
        const select = box.querySelector('.field-select');
        const customInput = box.querySelector('.custom-input-wrapper input');
        let val = (select.value === "CUSTOM_FIELD") ? customInput.value.trim() : select.value;
        if (val && val !== "") selectedFields.push(val);
    });
    if(selectedFields.length === 0) return alert("Please configure at least one field!");
    wizardData.fields = selectedFields;
    renderSortList();
    showSection('wizardStep3');
}

function renderSortList() {
    const list = document.getElementById('sortableList');
    list.innerHTML = wizardData.fields.map((f, i) => `
        <div class="sortable-item">
            <span class="font-semibold text-slate-700">${f}</span>
            <div class="flex gap-2">
                <button onclick="moveField(${i}, -1)" class="arrow-btn text-slate-500 hover:text-indigo-600 hover:border-indigo-600 transition-colors"><i class="fa-solid fa-arrow-up text-xs"></i></button>
                <button onclick="moveField(${i}, 1)" class="arrow-btn text-slate-500 hover:text-indigo-600 hover:border-indigo-600 transition-colors"><i class="fa-solid fa-arrow-down text-xs"></i></button>
            </div>
        </div>
    `).join('');
}

function moveField(index, dir) {
    const target = index + dir;
    if(target < 0 || target >= wizardData.fields.length) return;
    [wizardData.fields[index], wizardData.fields[target]] = [wizardData.fields[target], wizardData.fields[index]];
    renderSortList();
}

function saveTemplate() {
    const id = activeTemplate ? activeTemplate.id : Date.now();
    const newTemp = { id, name: wizardData.name, fields: wizardData.fields };
    if(activeTemplate) allTemplates = allTemplates.map(t => t.id === id ? newTemp : t);
    else allTemplates.push(newTemp);
    localStorage.setItem('docuPro_templates', JSON.stringify(allTemplates));
    renderSavedTemplates();
}

// --- 4. SAVED TEMPLATES LIBRARY ---
function renderSavedTemplates() {
    showSection('savedTemplatesList');
    const grid = document.getElementById('templatesGrid');
    if(allTemplates.length === 0) {
        grid.innerHTML = `<div class="col-span-full py-10 text-slate-400 text-center">No templates saved.</div>`;
        return;
    }
    grid.innerHTML = allTemplates.map(t => `
        <div class="option-card" style="padding:20px; text-align:left;">
            <h3 class="font-bold text-lg mb-1 text-slate-800">${t.name}</h3>
            <p class="text-xs text-slate-400 mb-4">${t.fields.length} Fields Configured</p>
            <div class="flex gap-2">
                <button onclick="useTemplate(${t.id})" class="btn-primary" style="padding:8px 15px; flex:1;">Use</button>
                <button onclick="deleteTemplate(${t.id})" class="text-red-400 hover:text-red-600 transition-colors px-2 text-xl">&times;</button>
            </div>
        </div>
    `).join('');
}

function useTemplate(id) {
    activeTemplate = allTemplates.find(t => t.id === id);
    document.getElementById('activeTempTitle').innerText = activeTemplate.name;
    showSection('useModeScreen');
}

function deleteTemplate(id) {
    if(confirm("Permanently delete this template?")) {
        allTemplates = allTemplates.filter(t => t.id !== id);
        localStorage.setItem('docuPro_templates', JSON.stringify(allTemplates));
        renderSavedTemplates();
    }
}

// --- 5. EXCEL & DATABASE LOGIC (SMART SCANNING) ---
function openDatabaseSearch() { 
    document.getElementById('slipsContainer').innerHTML = "";
    document.getElementById('printBtn').classList.add('hidden');
    showSection('dbSearchSection'); 
}

function handleExcelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        processDatabaseQueue(jsonData, true);
    };
    reader.readAsArrayBuffer(file);
    event.target.value = ''; 
}

function generateFromDB() {
    const roll = document.getElementById('singleRollInput').value.trim().toUpperCase();
    if (!roll) return alert("Please enter a Roll Number");
    
    processDatabaseQueue([{ "Roll Number": roll }], false);
}

function processDatabaseQueue(dataRows, isFromExcel = false) {
    pendingSlipsQueue = []; 
    let foundCount = 0;
    let processedRolls = new Set(); 

    const addSlip = (roll, extraData = {}) => {
        if (roll && !processedRolls.has(roll)) {
            processedRolls.add(roll);
            const existingData = studentDatabase[roll] || { "Roll Number": roll };
            pendingSlipsQueue.push({ ...existingData, ...extraData });
            foundCount++;
        }
    };

    if (dataRows.length > 0) {
        Object.keys(dataRows[0]).forEach(key => {
            const cleanKey = key.toString().trim().toUpperCase();
            if (cleanKey.length === 10 && /^[A-Z0-9]{10}$/.test(cleanKey)) {
                 addSlip(cleanKey);
            }
        });
    }

    dataRows.forEach(row => {
        let matchedRoll = null;

        const rollKey = Object.keys(row).find(k => {
            const clean = k.toLowerCase().replace(/[^a-z0-9]/g, '');
            return clean === 'rollnumber' || clean === 'rollno' || clean === 'htno' || clean === 'regdno';
        });

        if (rollKey) {
            matchedRoll = row[rollKey].toString().trim().toUpperCase();
        } else {
            Object.values(row).forEach(val => {
                if (!val) return;
                const cleanVal = val.toString().trim().toUpperCase();
                if (cleanVal.length === 10 && /^[A-Z0-9]{10}$/.test(cleanVal)) {
                    matchedRoll = cleanVal;
                }
            });
        }

        if (matchedRoll) {
            addSlip(matchedRoll, row);
        }
    });

    if (foundCount > 0) {
        processNextInQueue(); 
    } else {
        if (isFromExcel) {
            alert("Could not find any valid 10-digit Roll Numbers in the Excel sheet.");
        } else {
            alert("Please enter a valid Roll Number.");
        }
    }
}

// --- 6. QUEUE PROCESSOR & MISSING DATA LOGIC ---
function processNextInQueue() {
    if (pendingSlipsQueue.length === 0) {
        document.getElementById('printBtn').classList.remove('hidden');
        showSection('dbSearchSection'); 
        window.scrollTo({ top: document.getElementById('slipsContainer').offsetTop, behavior: 'smooth' });
        return;
    }

    const currentStudent = pendingSlipsQueue[0];
    const missingFields = activeTemplate.fields.filter(f => !currentStudent[f] || currentStudent[f].toString().trim() === "");

    if (missingFields.length > 0) {
        askForMissingData(currentStudent, missingFields);
    } else {
        createFinalSlip(currentStudent);
        pendingSlipsQueue.shift(); 
        processNextInQueue();      
    }
}

function askForMissingData(student, missingFields) {
    const nameStr = student['Name'] || student['Roll Number'];
    document.getElementById('missingDataMessage').innerHTML = `Student: <b>${nameStr}</b> is missing required fields.`;
    
    const formContainer = document.getElementById('missingDataForm');
    formContainer.innerHTML = missingFields.map(f => `
        <div class="text-left">
            <label class="block text-[10px] font-bold text-slate-500 uppercase mb-1">${f}</label>
            <input type="text" id="missing_input_${f.replace(/\s/g, '_')}" data-field="${f}" class="m-input standard-input focus:border-indigo-500" placeholder="Type ${f} here or leave blank for a pen line...">
        </div>
    `).join('');
    
    showSection('missingDataSection');
}

function cancelMissingData() {
    pendingSlipsQueue = []; 
    showSection('dbSearchSection');
}

function submitMissingData() {
    const currentStudent = pendingSlipsQueue[0];
    
    document.querySelectorAll('#missingDataForm input').forEach(input => {
        const fieldName = input.getAttribute('data-field');
        const val = input.value.trim();
        currentStudent[fieldName] = val !== "" ? val : "________________________"; 
    });

    createFinalSlip(currentStudent);
    pendingSlipsQueue.shift(); 
    processNextInQueue();
}

// --- 7. MANUAL ENTRY LOGIC ---
function openManualEntry() {
    document.getElementById('slipsContainer').innerHTML = "";
    document.getElementById('printBtn').classList.add('hidden');
    document.getElementById('memberCountInput').value = 1; // Reset to 1 by default
    showSection('manualEntrySetupSection');
}

function renderManualForms() {
    const count = parseInt(document.getElementById('memberCountInput').value) || 1;
    if (count < 1) return alert("Please enter a valid number (minimum 1).");

    const container = document.getElementById('manualFormFields');
    container.innerHTML = ""; // Clear previous forms

    // Loop to create a dedicated form box for each member
    for (let i = 0; i < count; i++) {
        let fieldsHtml = activeTemplate.fields.map(f => `
            <div class="text-left">
                <label class="block text-[10px] font-bold text-slate-400 uppercase mb-1">${f}</label>
                <input type="text" data-field="${f}" class="m-input-${i} standard-input focus:border-indigo-500" placeholder="Enter ${f}">
            </div>
        `).join('');

        container.innerHTML += `
            <div class="p-5 border border-slate-200 rounded-xl bg-slate-50 shadow-sm">
                <h3 class="text-sm font-bold text-indigo-600 mb-4 border-b border-slate-200 pb-2">Member ${i + 1}</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    ${fieldsHtml}
                </div>
            </div>
        `;
    }
    showSection('manualEntrySection');
}

function generateFromManual() {
    const count = parseInt(document.getElementById('memberCountInput').value) || 1;
    
    // Loop through each member's form box and extract the data
    for (let i = 0; i < count; i++) {
        const data = {};
        document.querySelectorAll(`.m-input-${i}`).forEach(input => {
            data[input.getAttribute('data-field')] = input.value;
        });
        createFinalSlip(data); // Generate a slip for this member
    }
    
    document.getElementById('printBtn').classList.remove('hidden');
    window.scrollTo({ top: document.getElementById('slipsContainer').offsetTop, behavior: 'smooth' });
}

// --- 8. THE SLIP RENDERER ---
function createFinalSlip(data) {
    const container = document.getElementById('slipsContainer');
    const slip = document.createElement('div');
    slip.className = "slip fade-in mb-6";
    
    let html = `<h4 class="font-bold text-[#6366f1] border-b border-slate-100 pb-3 mb-4 text-sm uppercase tracking-widest">${activeTemplate.name}</h4>`;
    
    activeTemplate.fields.forEach(f => {
        const val = data[f] || "________________________";
        html += `<div class="mb-4">
                    <span class="text-[10px] text-slate-400 block uppercase font-bold mb-1">${f}</span>
                    <span class="text-[15px] font-medium text-slate-800">${val}</span>
                 </div>`;
    });
    
    slip.innerHTML = html + `<div class="mt-6 pt-4 border-t border-dashed border-slate-200 text-[10px] text-slate-300 flex justify-between">
                                <span>Pragati Engineering College</span><span>Batch 2026</span>
                             </div>`;
    
    container.prepend(slip);
}

// --- 9. PRINT SIZE MODAL LOGIC ---
function openPrintModal() {
    document.getElementById('printModal').classList.remove('hidden');
}

function closePrintModal() {
    document.getElementById('printModal').classList.add('hidden');
}

function executePrint(layoutClass) {
    const container = document.getElementById('slipsContainer');
    
    container.classList.remove('layout-2up', 'layout-4up', 'layout-6up', 'layout-8up');
    container.classList.add(layoutClass);
    
    closePrintModal();
    
    setTimeout(() => {
        window.print();
    }, 100);
}

window.onload = () => showSection('homeScreen');