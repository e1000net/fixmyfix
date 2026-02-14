// FIX Message Generator for Avaloq
// Version 1.3.00

const app = {
    version: "1.3.00",
    
    // Configuration
    delimiterIn: String.fromCharCode(46), // Default: '.'
    delimiterOut: String.fromCharCode(10), // Default: newline
    
    // Tag definitions
    tagsDefinition: {},
    
    // Tag categories
    headers: [8, 9, 1128, 35, 49, 142, 56, 34, 52],
    tagsToEdit: [6, 14, 31, 32, 103, 151],
    timestampTags: [17, 34, 527],
    bodyExclude: [8, 9, 10],
    
    // FIX string transformations
    toStripFix: [
        ["FIXT.1.1", "FIXT_1_1"],
        ["BU.BE", "BU_BE"]
    ],
    
    // Message generation configuration
    tags2copy: [
        [8, 9, 56, 49, 142, 52, 11, 55, 48, 22, 54, 38, 40, 15, 59],
        [8, 9, 35, 49, 56, 50, 52, 37, 11, 55, 48, 22, 54, 38, 40, 15, 59, 32, 31, 30, 151, 14, 6, 60],
        [8, 9, 35, 49, 56, 50, 52, 37, 11, 55, 48, 22, 54, 38, 15, 30, 38],
        [8, 9, 56, 49, 142, 52, 11, 55, 48, 22, 54, 38, 40, 15, 59],
        [8, 9, 56, 49, 142, 52, 11, 55, 48, 22, 54, 38, 40, 15, 59]
    ],
    
    tags2copysrc: [
        [8, 9, 49, 56, 50, 52, 11, 55, 48, 22, 54, 38, 40, 15, 59],
        [8, 9, 35, 49, 56, 50, 52, 37, 11, 55, 48, 22, 54, 38, 40, 15, 59, 32, 31, 30, 151, 14, 6, 60],
        [8, 9, 35, 49, 56, 50, 52, 37, 11, 55, 48, 22, 54, 38, 15, 30, 14],
        [8, 9, 49, 56, 50, 52, 11, 55, 48, 22, 54, 38, 40, 15, 59],
        [8, 9, 49, 56, 50, 52, 11, 55, 48, 22, 54, 38, 40, 15, 59]
    ],
    
    tags2add: [
        [35, 37, 17, 150, 39, 32, 31, 30, 151, 14, 6, 60, 34],
        [150, 39, 34, 17],
        [34, 527, 64, 39, 150, 17, 453, 448, 452, 448, 452, 448, 452, 60, 75, 6, 151, 29, 31, 32],
        [35, 37, 17, 150, 39, 32, 31, 151, 14, 6, 60, 34],
        [35, 37, 17, 150, 39, 103, 151, 14, 6, 60, 34]
    ],
    
    tags2addVal: [
        [8, "x", "x", "m", "m", 0, 0, "207", "38", 0, 0, "t", "x"],
        ["m", "m", "x", "x"],
        ["x", "x", "d+1", 2, "m", "x", 2, "=PB", 3, "=STEX.TP", 1, "=AVALOQ_TRADING_UAT", 3, "t", "d", 111, 0, 1, 111, "38"],
        [8, "x", "x", "m", "m", 0, 0, "38", 0, 0, "t", "x"],
        [8, "x", "x", 8, 8, "99", "38", 0, 0, "t", "x"]
    ],
    
    tags2addPos: [
        [49, 11, 55, 55, 55, 0, 0, 0, 0, 0, 0, 0, 50],
        [55, 55, 50, 150],
        [50, 11, 55, 64, 39, 150, 17, 17, 17, 17, 17, 17, 17, 0, 60, 75, 14, 151, 30, 31],
        [49, 11, 55, 55, 55, 0, 0, 0, 0, 0, 0, 0, 50],
        [49, 11, 55, 55, 55, 55, 0, 0, 0, 0, 50]
    ],
    
    execReport: ["A", "0", "F", "4", "8"],
    
    // Data storage
    tableIn: [[]],
    tableOut: [[], [], [], [], []],
    indexUpdateBtnCancel: 0,
    
    // Table ID mapping
    tableIdMap: {
        'original': 'tagstable',
        'A': 'tagstable2',
        '0': 'tagstable3',
        'F': 'tagstable4',
        '4': 'tagstable2',
        '8': 'tagstable2'
    },
    
    // Initialize the application
    init() {
        this.initializeTagDefinitions();
        this.setupEventListeners();
        this.loadUrlParameters();
        this.updateVersionBadge();
    },
    
    // Toggle panel collapse
    togglePanel(panelId) {
        const panel = document.getElementById(panelId);
        if (panel) {
            panel.classList.toggle('collapsed');
        }
    },
    
    // Show/hide sections
    showSection(sectionName) {
        const readSection = document.getElementById('readSection');
        const generateSection = document.getElementById('generateSection');
        const navRead = document.getElementById('navRead');
        const navGenerate = document.getElementById('navGenerate');
        
        if (sectionName === 'read') {
            if (readSection) readSection.style.display = 'block';
            if (generateSection) generateSection.style.display = 'none';
            if (navRead) navRead.classList.add('active');
            if (navGenerate) navGenerate.classList.remove('active');
        } else if (sectionName === 'generate') {
            if (readSection) readSection.style.display = 'none';
            if (generateSection) generateSection.style.display = 'block';
            if (navRead) navRead.classList.remove('active');
            if (navGenerate) navGenerate.classList.add('active');
            
            // Check if we have parsed data
            if (this.tableIn && this.tableIn[0] && this.tableIn[0].length > 0) {
                // Show main content
                const noDataSection = document.getElementById('noDataSection');
                const instructionsSection = document.getElementById('instructionsSection');
                const mainContent = document.getElementById('mainContent');
                
                if (noDataSection) noDataSection.style.display = 'none';
                if (instructionsSection) instructionsSection.style.display = 'block';
                if (mainContent) mainContent.style.display = 'grid';
                
                // Display original table in generate section
                this.table2html(this.tableIn[0], "tagstableGen");
            } else {
                // Show no data message
                const noDataSection = document.getElementById('noDataSection');
                const instructionsSection = document.getElementById('instructionsSection');
                const mainContent = document.getElementById('mainContent');
                
                if (noDataSection) noDataSection.style.display = 'block';
                if (instructionsSection) instructionsSection.style.display = 'none';
                if (mainContent) mainContent.style.display = 'none';
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    },
    
    // Fill with default value
    fillDefaultValue() {
        const defaultFixMessage = '8=FIXT.1.1.9=526.35=D.1128=9.49=AVALOQ_TRADING_UAT.56=ITIVITI_TRADING_UAT.34=225304949.142=BU.BE.52=20260206-13:45:58.11=96604997.453=1.448=HENRY.447=D.452=3.21=3.18=H.1868=3.1869=1.1870=1.1869=2.1870=1.1869=3.1870=1.100=XBRU.55=[N/A].48=BE0003810273.22=4.454=3.455=1799561.456=D.455=BBG001S96867.456=S.455=PROX Equity.456=A.207=XBRU.107=PROXIMUS SA (BE0003810273) (CL).54=2.60=20260206-13:45:58.38=5.40=2.44=9.15=EUR.59=6.432=20260308.126=20260308-22:59:59.528=A.1815=1.582=4.7020=I_HENRY_STEX_TECH_BE.7021=Technical user for Henry Stex APIs.10=134.';
        
        const inputFix = document.getElementById('inputFix');
        if (inputFix) {
            inputFix.value = defaultFixMessage;
            // Set delimiter to period (46) since the default message uses periods
            const delimiterInInput = document.getElementById('delimiterCodeIn');
            if (delimiterInInput) {
                delimiterInInput.value = 46;
                this.setDelimiter('in');
            }
            // Focus and select the text
            inputFix.focus();
            inputFix.select();
            this.showFeedback('Default FIX message loaded', 'success');
        }
    },
    
    // Initialize tag definitions
    initializeTagDefinitions() {
        const tags = {
            1: "Account",
            6: "average price",
            8: "BeginString",
            9: "BodyLength",
            11: "ClOrdID",
            14: "Cumulated Qty",
            15: "Currency",
            17: "ExecID",
            29: "Broker Capacity",
            30: "Market Id",
            31: "This Exec Px",
            32: "This Exec Qty",
            34: "MsgSeqNum",
            35: "MsgType",
            37: "OrderID",
            38: "OrderQty",
            39: "OrdStatus",
            40: "OrdType",
            41: "OrigClOrdID",
            44: "LimitPrice",
            48: "Instrument ISIN",
            49: "SenderCompID",
            50: "SenderSubID",
            52: "SendingTime",
            54: "Side",
            55: "Symbol",
            56: "TargetCompID",
            57: "TargetSubID",
            60: "TransactTime",
            64: "Value Date",
            75: "Trade Date",
            100: "Market",
            103: "OrdRejReason",
            126: "Expiration Time",
            142: "SenderLocationID",
            143: "TargetLocationID",
            150: "ExecType",
            151: "Remain Qty",
            194: "LastSpotRate",
            432: "Expiration Date",
            448: "Party ID",
            461: "CFICode",
            555: "NoLegs",
            556: "LegCurrency",
            588: "LegSettlDate",
            600: "LegSymbol",
            608: "LegCFICode",
            624: "LegSide",
            637: "LegLastPx",
            687: "LegQty",
            1128: "ApplVerID"
        };
        
        this.tagsDefinition = tags;
    },
    
    // Setup event listeners
    setupEventListeners() {
        // Delimiter inputs
        const delimiterIn = document.getElementById('delimiterCodeIn');
        const delimiterOut = document.getElementById('delimiterCodeOut');
        
        if (delimiterIn) {
            delimiterIn.addEventListener('change', () => this.setDelimiter('in'));
        }
        
        if (delimiterOut) {
            delimiterOut.addEventListener('change', () => this.setDelimiter('out'));
        }
        
        // Help button
        const helpBtn = document.getElementById('helpBtn');
        if (helpBtn) {
            helpBtn.addEventListener('click', () => this.showHelp());
        }
        
        // Modal close
        const modal = document.getElementById('helpModal');
        const overlay = document.getElementById('overlay');
        
        if (overlay) {
            overlay.addEventListener('click', () => this.closeHelp());
        }
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeHelp();
            }
        });
        
        // Auto-select input on load
        const inputFix = document.getElementById('inputFix');
        if (inputFix) {
            inputFix.addEventListener('focus', function() {
                this.select();
            });
        }
    },
    
    // Load URL parameters
    loadUrlParameters() {
        const url = new URL(window.location.href);
        const del = url.searchParams.get("del");
        
        if (del !== null) {
            this.delimiterIn = String.fromCharCode(parseInt(del));
        }
        
        // Update input fields
        const delimiterInInput = document.getElementById('delimiterCodeIn');
        const delimiterOutInput = document.getElementById('delimiterCodeOut');
        
        if (delimiterInInput) {
            delimiterInInput.value = this.delimiterIn.charCodeAt(0);
        }
        
        if (delimiterOutInput) {
            delimiterOutInput.value = this.delimiterOut.charCodeAt(0);
        }
    },
    
    // Update version badge
    updateVersionBadge() {
        const versionBadge = document.getElementById('versionBadge');
        if (versionBadge) {
            versionBadge.textContent = `v${this.version}`;
        }
    },
    
    // Set delimiter
    setDelimiter(direction) {
        if (direction === "in") {
            const value = parseInt(document.getElementById("delimiterCodeIn").value);
            this.delimiterIn = String.fromCharCode(value);
            console.log("Delimiter IN set to chr(" + value + ")");
        } else {
            const value = parseInt(document.getElementById("delimiterCodeOut").value);
            this.delimiterOut = String.fromCharCode(value);
            console.log("Delimiter OUT set to chr(" + value + ")");
        }
    },
    
    // Show help modal
    showHelp() {
        const modal = document.getElementById('helpModal');
        const overlay = document.getElementById('overlay');
        
        if (modal) {
            modal.classList.add('show');
            modal.setAttribute('aria-hidden', 'false');
        }
        
        if (overlay) {
            overlay.classList.add('show');
        }
        
        document.body.style.overflow = 'hidden';
    },
    
    // Close help modal
    closeHelp() {
        const modal = document.getElementById('helpModal');
        const overlay = document.getElementById('overlay');
        
        if (modal) {
            modal.classList.remove('show');
            modal.setAttribute('aria-hidden', 'true');
        }
        
        if (overlay) {
            overlay.classList.remove('show');
        }
        
        document.body.style.overflow = '';
    },
    
    // Strip characters from string
    strip(str, charCode) {
        let result = "";
        for (let i = 0; i < str.length; i++) {
            if (str.charCodeAt(i) !== charCode) {
                result += str.charAt(i);
            }
        }
        return result;
    },
    
    // Copy to clipboard
    copyToClipboard() {
        // Try to get from generate section first, then read section
        let copyText = document.getElementById("resultFix");
        if (!copyText || !copyText.value) {
            copyText = document.getElementById("resultFixRead");
        }
        
        if (!copyText || !copyText.value) {
            this.showFeedback("No FIX message to copy", "error");
            return;
        }
        
        const clipboardTxt = this.strip(copyText.value, 13);
        
        navigator.clipboard.writeText(clipboardTxt).then(() => {
            this.showFeedback("Copied to clipboard!", "success");
        }).catch(err => {
            console.error("Failed to copy:", err);
            this.showFeedback("Failed to copy", "error");
        });
    },
    
    // Show feedback message
    showFeedback(message, type = "success") {
        // Remove existing feedback
        const existing = document.querySelector(".copied-feedback");
        if (existing) {
            existing.remove();
        }
        
        const feedback = document.createElement("div");
        feedback.className = `copied-feedback ${type}`;
        feedback.textContent = message;
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.remove();
        }, 3000);
    },
    
    // Strip FIX string
    stripFix(fixStr, direction) {
        const a = direction === "in" ? 0 : 1;
        const b = direction === "in" ? 1 : 0;
        let strippedFix = fixStr;
        
        if (this.delimiterIn === ".") {
            for (let i = 0; i < this.toStripFix.length; i++) {
                strippedFix = strippedFix.replace(this.toStripFix[i][a], this.toStripFix[i][b]);
            }
        }
        
        return strippedFix;
    },
    
    // Calculate checksum
    checksum(str) {
        let checks = 0;
        for (let i = 0; i < str.length; i++) {
            checks += str.charCodeAt(i);
        }
        return checks % 256;
    },
    
    // Generate date string
    dateStr(format, offset) {
        const date_ob = new Date((new Date()).valueOf() + 1000 * 3600 * 24 * offset);
        let dtStr = "";
        
        const date = ("0" + date_ob.getUTCDate()).slice(-2);
        const month = ("0" + (date_ob.getUTCMonth() + 1)).slice(-2);
        const year = date_ob.getUTCFullYear();
        const hours = ("0" + (date_ob.getUTCHours())).slice(-2);
        const minutes = ("0" + (date_ob.getUTCMinutes())).slice(-2);
        const seconds = ("0" + (date_ob.getUTCSeconds())).slice(-2);
        
        if (format === "d") {
            dtStr = "" + year + month + date;
        } else if (format === "t") {
            dtStr = year + month + date + "-" + hours + ":" + minutes + ":" + seconds;
        }
        
        return dtStr;
    },
    
    // Generate FIX message
    generateFix(messageType) {
        let tableArray;
        let tableId;
        
        if (messageType === 'original') {
            tableArray = this.tableIn[0];
            // Check which section we're in
            const readSection = document.getElementById('readSection');
            if (readSection && readSection.style.display !== 'none') {
                tableId = 'tagstable';
            } else {
                tableId = 'tagstableGen';
            }
        } else {
            // This shouldn't happen, but handle it
            return;
        }
        
        // Use the same logic as generateFixFromArray to handle sorted display
        this.generateFixFromArray(tableArray, tableId);
        
        // Show output section on read page
        const outputSection = document.getElementById('outputSection');
        if (outputSection) {
            outputSection.style.display = 'block';
        }
    },
    
    // Find tag value in table array
    findTagValue(tag, tableArray) {
        for (let i = 0; i < tableArray.length; i++) {
            if (parseInt(tableArray[i][1]) === tag) {
                return tableArray[i][2];
            }
        }
        return "";
    },
    
    // Find tag index in table array
    findTagId(tag, tableArray) {
        for (let i = 0; i < tableArray.length; i++) {
            if (tableArray[i][1] == tag) {
                return i;
            }
        }
        return -1;
    },
    
    // Copy tags for new message
    copyTags(arrayIn, arrayOut, msgTypeIndex) {
        for (let i = 0; i < this.tags2copy[msgTypeIndex].length; i++) {
            const tag = parseInt(this.tags2copy[msgTypeIndex][i]);
            const fromTag = parseInt(this.tags2copysrc[msgTypeIndex][i]);
            const tagValue = this.findTagValue(tag, arrayIn);
            
            const arrayElement = [this.tagsDefinition[fromTag], fromTag, tagValue];
            arrayOut[msgTypeIndex].push(arrayElement);
        }
    },
    
    // Add tags to message
    addTags(arrayIn, arrayOut, tableId, msgTypeIndex) {
        for (let i = 0; i < this.tags2add[msgTypeIndex].length; i++) {
            const tag = this.tags2add[msgTypeIndex][i];
            const tagConversion = this.tags2addVal[msgTypeIndex][i];
            let tagValue;
            
            if (tagConversion === "x") {
                tagValue = Date.now();
                tagValue = "" + tag + tagValue;
            } else if (tagConversion === "t") {
                tagValue = this.dateStr("t", 0);
            } else if (tagConversion === "d") {
                tagValue = this.dateStr("d", 0);
            } else if (tagConversion === "d+1") {
                tagValue = this.dateStr("d", 1);
            } else if (tagConversion === "m") {
                tagValue = this.execReport[msgTypeIndex];
            } else if (tagConversion === "-") {
                tagValue = "";
            } else if (tagConversion + 0 == tagConversion) {
                tagValue = tagConversion;
            } else {
                if (tagConversion.charAt(0) === "=") {
                    tagValue = tagConversion.substr(1, tagConversion.length - 1);
                } else {
                    tagValue = this.findTagValue(tagConversion, arrayIn);
                }
            }
            
            const arrayElement = [this.tagsDefinition[tag], tag, tagValue];
            
            if (this.tags2addPos[msgTypeIndex][i] === 0) {
                arrayOut[msgTypeIndex].push(arrayElement);
            } else {
                const insertPos = this.findTagId(this.tags2addPos[msgTypeIndex][i], arrayOut[msgTypeIndex]);
                if (insertPos >= 0) {
                    arrayOut[msgTypeIndex].splice(insertPos, 0, arrayElement);
                } else {
                    arrayOut[msgTypeIndex].push(arrayElement);
                }
            }
        }
    },
    
    // Create message
    createMessage(messageType) {
        const msTypeIndex = this.execReport.indexOf(messageType);
        if (msTypeIndex === -1) return;
        
        const tableId = this.tableIdMap[messageType] || 'tagstable2';
        const btnId = `exec${messageType}`;
        
        // Disable buttons
        const btn = document.getElementById(btnId);
        if (btn) btn.disabled = true;
        
        if (messageType === '4') {
            document.getElementById('execA')?.setAttribute('disabled', 'true');
            document.getElementById('exec8')?.setAttribute('disabled', 'true');
            this.indexUpdateBtnCancel = 3;
        } else if (messageType === 'A') {
            document.getElementById('exec4')?.setAttribute('disabled', 'true');
            document.getElementById('exec8')?.setAttribute('disabled', 'true');
        } else if (messageType === '8') {
            document.getElementById('execA')?.setAttribute('disabled', 'true');
            document.getElementById('exec4')?.setAttribute('disabled', 'true');
            this.indexUpdateBtnCancel = 4;
        }
        
        // Determine source table
        let sourceTable;
        if (messageType === 'A' || messageType === '4' || messageType === '8') {
            sourceTable = this.tableIn[0];
        } else if (messageType === '0') {
            sourceTable = this.tableOut[0];
        } else if (messageType === 'F') {
            sourceTable = this.tableOut[1];
        }
        
        this.tableOut[msTypeIndex] = [];
        this.copyTags(sourceTable, this.tableOut, msTypeIndex);
        this.addTags(sourceTable, this.tableOut, tableId, msTypeIndex);
        this.table2html(this.tableOut[msTypeIndex], tableId);
        this.generateFixFromArray(this.tableOut[msTypeIndex], tableId);
    },
    
    // Create all messages
    createMessagesAll() {
        this.createMessage('A');
        this.createMessage('0');
        this.createMessage('F');
        const execAllBtn = document.getElementById('execAll');
        if (execAllBtn) execAllBtn.disabled = true;
    },
    
    // Update message
    updateMessage(messageType) {
        let tableArray;
        let tableId;
        
        if (messageType === 'original') {
            tableArray = this.tableIn[0];
            // Check which section we're in
            const readSection = document.getElementById('readSection');
            if (readSection && readSection.style.display !== 'none') {
                tableId = 'tagstable';
            } else {
                tableId = 'tagstableGen';
            }
        } else {
            const msTypeIndex = this.execReport.indexOf(messageType);
            if (msTypeIndex === -1) return;
            
            // Handle cancel/reject special case
            if (messageType === 'A' || messageType === '4' || messageType === '8') {
                const index = messageType === '4' ? 3 : (messageType === '8' ? 4 : 0);
                tableArray = this.tableOut[index];
            } else {
                tableArray = this.tableOut[msTypeIndex];
            }
            
            tableId = this.tableIdMap[messageType] || 'tagstable2';
        }
        
        this.generateFixFromArray(tableArray, tableId);
    },
    
    // Generate FIX from array (internal method)
    generateFixFromArray(tableArray, tableId) {
        let newFix = "";
        let bodyFix = "";
        let headerFix = "";
        let bodylength = 0;
        
        // Read all input values and map them back to the original array by tag number
        // Since display is sorted, we need to read all inputs and find their corresponding tags
        for (let i = 0; i < tableArray.length; i++) {
            const inputElement = document.getElementById(tableId + "_" + i);
            
            if (inputElement) {
                // Get the tag number from the table cell (second column)
                const row = inputElement.closest('tr');
                if (row) {
                    const tagCell = row.cells[1]; // Second column (index 1) contains the tag
                    if (tagCell) {
                        const tag = parseInt(tagCell.textContent);
                        let tagInputValue = inputElement.value;
                        
                        if (tagInputValue !== "") {
                            if (this.timestampTags.includes(tag)) {
                                tagInputValue = parseInt(tagInputValue) + 1;
                                inputElement.value = tagInputValue;
                            }
                            
                            // Update the original array by finding the element with this tag
                            const arrayIndex = tableArray.findIndex(item => parseInt(item[1]) === tag);
                            if (arrayIndex !== -1) {
                                tableArray[arrayIndex][2] = tagInputValue;
                            }
                        }
                    }
                }
            }
        }
        
        // Now generate FIX using the original array order
        for (let i = 0; i < tableArray.length; i++) {
            const tag = parseInt(tableArray[i][1]);
            let tagTxt = "" + tag + "=";
            const tagInputValue = tableArray[i][2];
            
            if (tagInputValue !== "") {
                tagTxt += tagInputValue;
                
                if (this.bodyExclude.includes(tag)) {
                    if (tag !== 9) {
                        headerFix += tagTxt;
                        headerFix += this.delimiterOut;
                    }
                } else {
                    bodyFix += tagTxt;
                    bodyFix += this.delimiterOut;
                }
            }
        }
        
        bodylength = bodyFix.length;
        newFix = headerFix + "9=" + bodylength + this.delimiterOut;
        newFix += bodyFix;
        newFix = this.stripFix(newFix, "out");
        const checkSum = this.checksum(newFix).toString().padStart(3, '0');
        newFix += "10=" + checkSum;
        
        // Update both result textareas if they exist
        const resultFix = document.getElementById("resultFix");
        const resultFixRead = document.getElementById("resultFixRead");
        if (resultFix) {
            resultFix.value = newFix;
        }
        if (resultFixRead) {
            resultFixRead.value = newFix;
        }
    },
    
    // Convert table array to HTML
    table2html(arrayIn, tableId) {
        const table = document.getElementById(tableId);
        if (!table) return;
        
        const tbody = table.querySelector('tbody');
        if (!tbody) return;
        
        // Clear existing rows
        tbody.innerHTML = '';
        
        // Sort array: editable fields first, then others
        const sortedArray = [...arrayIn].sort((a, b) => {
            const tagA = parseInt(a[1]);
            const tagB = parseInt(b[1]);
            const aIsEditable = this.tagsToEdit.includes(tagA);
            const bIsEditable = this.tagsToEdit.includes(tagB);
            
            // Editable fields come first
            if (aIsEditable && !bIsEditable) return -1;
            if (!aIsEditable && bIsEditable) return 1;
            
            // Within same category, maintain original order
            return 0;
        });
        
        for (let i = 0; i < sortedArray.length; i++) {
            const tag = parseInt(sortedArray[i][1]);
            const tagValue = sortedArray[i][2];
            const descr = this.tagsDefinition[tag] || `Tag ${tag}`;
            
            const newRow = document.createElement("tr");
            const newCellDesc = document.createElement("td");
            const newCell = document.createElement("td");
            const newCell2 = document.createElement("td");
            
            if (this.headers.includes(tag)) {
                newCellDesc.className = "headertag";
            }
            
            const cellInput = document.createElement("input");
            cellInput.type = "text";
            cellInput.className = "tag";
            cellInput.id = tableId + "_" + i;
            cellInput.value = tagValue || "";
            
            if (this.tagsToEdit.includes(tag)) {
                cellInput.classList.add("edit-required");
            }
            
            if (this.timestampTags.includes(tag)) {
                cellInput.classList.add("timestamp");
            }
            
            newCellDesc.textContent = descr;
            newCell.textContent = tag;
            newCell2.appendChild(cellInput);
            
            newRow.appendChild(newCellDesc);
            newRow.appendChild(newCell);
            newRow.appendChild(newCell2);
            
            tbody.appendChild(newRow);
        }
        
        // Store sorted array reference for this table (needed for reading values back)
        // We'll use the tag number to map back to the original array
    },
    
    // Read FIX message
    readFIX() {
        const inputFix = document.getElementById("inputFix");
        if (!inputFix) return;
        
        const fixStr = inputFix.value.trim();
        if (!fixStr) {
            this.showFeedback("Please enter a FIX message", "error");
            return;
        }
        
        const readBtn = document.getElementById("readtags");
        if (readBtn) readBtn.disabled = true;
        
        // Clear previous data
        this.tableIn[0] = [];
        this.tableOut = [[], [], [], [], []];
        const table = document.getElementById("tagstable");
        if (table) {
            const tbody = table.querySelector('tbody');
            if (tbody) tbody.innerHTML = '';
        }
        
        const fixStart = fixStr.search("8=FIX");
        if (fixStart === -1) {
            this.showFeedback("Invalid FIX message format", "error");
            if (readBtn) readBtn.disabled = false;
            return;
        }
        
        const strippedFixStr = this.stripFix(fixStr.substring(fixStart), "in");
        const partsArray = strippedFixStr.split(this.delimiterIn);
        
        for (let i = 0; i < partsArray.length; i++) {
            const part = partsArray[i];
            const p = part.search("=");
            
            if (p > -1) {
                const tagValue = part.substring(p + 1);
                const tag = part.substring(0, p);
                
                if (tag !== "10" && tag !== "") {
                    const tagNum = parseInt(tag);
                    if (!isNaN(tagNum)) {
                        this.tableIn[0].push([this.tagsDefinition[tagNum] || `Tag ${tag}`, tag, tagValue]);
                    }
                }
            }
        }
        
        this.table2html(this.tableIn[0], "tagstable");
        
        // Show parsed section on read page
        const parsedSection = document.getElementById('parsedSection');
        if (parsedSection) {
            parsedSection.style.display = 'block';
        }
        
        // Show continue button at top
        const continueBtnTop = document.getElementById('continueBtnTop');
        if (continueBtnTop) {
            continueBtnTop.style.display = 'inline-flex';
        }
        
        this.showFeedback("FIX message parsed successfully", "success");
        
        if (readBtn) readBtn.disabled = false;
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        app.init();
    });
} else {
    app.init();
}
