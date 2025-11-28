// DMC Color Palette (subset of popular colors)
const dmcColors = [
    { code: '310', name: 'Black', hex: '#000000' },
    { code: '520', name: 'Fern Green', hex: '#4A5D23' },
    { code: '666', name: 'Christmas Red', hex: '#C8102E' },
    { code: '321', name: 'Red', hex: '#C5282F' },
    { code: '304', name: 'Red Medium', hex: '#B22234' },
    { code: '498', name: 'Red Dark', hex: '#8B0000' },
    { code: '817', name: 'Coral Red Very Dark', hex: '#A0522D' },
    { code: '370', name: 'Mustard', hex: '#DAA520' },
    { code: '3820', name: 'Straw', hex: '#F5DEB3' },
    { code: '3821', name: 'Straw Light', hex: '#FFE4B5' },
    { code: '3822', name: 'Straw Very Light', hex: '#FFF8DC' },
    { code: '3823', name: 'Yellow Light', hex: '#FFFF99' },
    { code: '3824', name: 'Yellow', hex: '#FFD700' },
    { code: '3825', name: 'Yellow Medium', hex: '#FFA500' },
    { code: '3826', name: 'Yellow Dark', hex: '#FF8C00' },
    { code: '3827', name: 'Golden Yellow', hex: '#DAA520' },
    { code: '3828', name: 'Golden Yellow Medium', hex: '#B8860B' },
    { code: '3829', name: 'Golden Yellow Dark', hex: '#8B7355' },
    { code: '3830', name: 'Golden Yellow Very Dark', hex: '#8B4513' },
    { code: '3831', name: 'Terra Cotta', hex: '#CD853F' },
    { code: '3832', name: 'Terra Cotta Medium', hex: '#A0522D' },
    { code: '3833', name: 'Terra Cotta Dark', hex: '#8B4513' },
    { code: '3834', name: 'Terra Cotta Very Dark', hex: '#654321' },
    { code: '3835', name: 'Rosewood', hex: '#8B0000' },
    { code: '3836', name: 'Rosewood Medium', hex: '#A0522D' },
    { code: '3837', name: 'Rosewood Dark', hex: '#8B4513' },
    { code: '3838', name: 'Rosewood Very Dark', hex: '#654321' },
    { code: '3839', name: 'Pecan', hex: '#8B7355' },
    { code: '3840', name: 'Pecan Medium', hex: '#A0522D' },
    { code: '3841', name: 'Pecan Dark', hex: '#8B4513' },
    { code: '3842', name: 'Pecan Very Dark', hex: '#654321' },
    { code: '3843', name: 'Tan', hex: '#D2B48C' },
    { code: '3844', name: 'Tan Medium', hex: '#BC9A6A' },
    { code: '3845', name: 'Tan Dark', hex: '#8B7355' },
    { code: '3846', name: 'Tan Very Dark', hex: '#654321' },
    { code: '3847', name: 'Topaz', hex: '#FFD700' },
    { code: '3848', name: 'Topaz Medium', hex: '#DAA520' },
    { code: '3849', name: 'Topaz Dark', hex: '#B8860B' },
    { code: '3850', name: 'Topaz Very Dark', hex: '#8B7355' },
    { code: '3851', name: 'Old Gold', hex: '#DAA520' },
    { code: '3852', name: 'Old Gold Medium', hex: '#B8860B' },
    { code: '3853', name: 'Old Gold Dark', hex: '#8B7355' },
    { code: '3854', name: 'Old Gold Very Dark', hex: '#8B4513' },
    { code: '3855', name: 'Autumn Gold', hex: '#FF8C00' },
    { code: '3856', name: 'Autumn Gold Medium', hex: '#D2691E' },
    { code: '3857', name: 'Autumn Gold Dark', hex: '#A0522D' },
    { code: '3858', name: 'Autumn Gold Very Dark', hex: '#8B4513' },
    { code: '3859', name: 'Mahogany', hex: '#8B0000' },
    { code: '3860', name: 'Mahogany Medium', hex: '#A0522D' },
    { code: '3861', name: 'Mahogany Dark', hex: '#8B4513' },
    { code: '3862', name: 'Mahogany Very Dark', hex: '#654321' },
    { code: '3863', name: 'Sunset Gold', hex: '#FFD700' },
    { code: '3864', name: 'Sunset Gold Medium', hex: '#DAA520' },
    { code: '3865', name: 'Sunset Gold Dark', hex: '#B8860B' },
    { code: '3866', name: 'Sunset Gold Very Dark', hex: '#8B7355' },
    { code: '3867', name: 'Pumpkin', hex: '#FF8C00' },
    { code: '3868', name: 'Pumpkin Medium', hex: '#D2691E' },
    { code: '3869', name: 'Pumpkin Dark', hex: '#A0522D' },
    { code: '3870', name: 'Pumpkin Very Dark', hex: '#8B4513' },
    { code: '3871', name: 'Burnt Orange', hex: '#FF4500' },
    { code: '3872', name: 'Burnt Orange Medium', hex: '#FF6347' },
    { code: '3873', name: 'Burnt Orange Dark', hex: '#FF4500' },
    { code: '3874', name: 'Burnt Orange Very Dark', hex: '#DC143C' },
    { code: '3875', name: 'Orange', hex: '#FFA500' },
    { code: '3876', name: 'Orange Medium', hex: '#FF8C00' },
    { code: '3877', name: 'Orange Dark', hex: '#FF7F50' },
    { code: '3878', name: 'Orange Very Dark', hex: '#FF6347' },
    { code: '3879', name: 'Peach', hex: '#FFE4B5' },
    { code: '3880', name: 'Peach Medium', hex: '#FFDAB9' },
    { code: '3881', name: 'Peach Dark', hex: '#FFCCCB' },
    { code: '3882', name: 'Peach Very Dark', hex: '#FFB6C1' },
    { code: '3883', name: 'Coral', hex: '#FF7F50' },
    { code: '3884', name: 'Coral Medium', hex: '#FF6347' },
    { code: '3885', name: 'Coral Dark', hex: '#FF4500' },
    { code: '3886', name: 'Coral Very Dark', hex: '#DC143C' },
    { code: '3887', name: 'Salmon', hex: '#FA8072' },
    { code: '3888', name: 'Salmon Medium', hex: '#FF6347' },
    { code: '3889', name: 'Salmon Dark', hex: '#FF4500' },
    { code: '3890', name: 'Salmon Very Dark', hex: '#DC143C' },
    { code: '3891', name: 'Rose', hex: '#FFB6C1' },
    { code: '3892', name: 'Rose Medium', hex: '#FF69B4' },
    { code: '3893', name: 'Rose Dark', hex: '#FF1493' },
    { code: '3894', name: 'Rose Very Dark', hex: '#DC143C' },
    { code: '3895', name: 'Pink', hex: '#FFC0CB' },
    { code: '3896', name: 'Pink Medium', hex: '#FF69B4' },
    { code: '3897', name: 'Pink Dark', hex: '#FF1493' },
    { code: '3898', name: 'Pink Very Dark', hex: '#DC143C' },
    { code: '3899', name: 'Hot Pink', hex: '#FF69B4' },
    { code: '3900', name: 'Hot Pink Medium', hex: '#FF1493' },
    { code: '3901', name: 'Hot Pink Dark', hex: '#DC143C' },
    { code: '3902', name: 'Hot Pink Very Dark', hex: '#B22234' },
    { code: '3903', name: 'Magenta', hex: '#FF00FF' },
    { code: '3904', name: 'Magenta Medium', hex: '#DC143C' },
    { code: '3905', name: 'Magenta Dark', hex: '#B22234' },
    { code: '3906', name: 'Magenta Very Dark', hex: '#8B0000' },
    { code: '3907', name: 'Purple', hex: '#800080' },
    { code: '3908', name: 'Purple Medium', hex: '#9370DB' },
    { code: '3909', name: 'Purple Dark', hex: '#8A2BE2' },
    { code: '3910', name: 'Purple Very Dark', hex: '#4B0082' },
    { code: '3911', name: 'Violet', hex: '#8A2BE2' },
    { code: '3912', name: 'Violet Medium', hex: '#9370DB' },
    { code: '3913', name: 'Violet Dark', hex: '#8A2BE2' },
    { code: '3914', name: 'Violet Very Dark', hex: '#4B0082' },
    { code: '3915', name: 'Lavender', hex: '#E6E6FA' },
    { code: '3916', name: 'Lavender Medium', hex: '#DDA0DD' },
    { code: '3917', name: 'Lavender Dark', hex: '#9370DB' },
    { code: '3918', name: 'Lavender Very Dark', hex: '#8A2BE2' },
    { code: '3919', name: 'Blue', hex: '#0000FF' },
    { code: '3920', name: 'Blue Medium', hex: '#4169E1' },
    { code: '3921', name: 'Blue Dark', hex: '#0000CD' },
    { code: '3922', name: 'Blue Very Dark', hex: '#000080' },
    { code: '3923', name: 'Royal Blue', hex: '#4169E1' },
    { code: '3924', name: 'Royal Blue Medium', hex: '#0000CD' },
    { code: '3925', name: 'Royal Blue Dark', hex: '#000080' },
    { code: '3926', name: 'Royal Blue Very Dark', hex: '#191970' },
    { code: '3927', name: 'Navy Blue', hex: '#000080' },
    { code: '3928', name: 'Navy Blue Medium', hex: '#191970' },
    { code: '3929', name: 'Navy Blue Dark', hex: '#000080' },
    { code: '3930', name: 'Navy Blue Very Dark', hex: '#000000' },
    { code: '3931', name: 'Sky Blue', hex: '#87CEEB' },
    { code: '3932', name: 'Sky Blue Medium', hex: '#4682B4' },
    { code: '3933', name: 'Sky Blue Dark', hex: '#4169E1' },
    { code: '3934', name: 'Sky Blue Very Dark', hex: '#0000CD' },
    { code: '3935', name: 'Turquoise', hex: '#40E0D0' },
    { code: '3936', name: 'Turquoise Medium', hex: '#20B2AA' },
    { code: '3937', name: 'Turquoise Dark', hex: '#008B8B' },
    { code: '3938', name: 'Turquoise Very Dark', hex: '#2F4F4F' },
    { code: '3939', name: 'Teal', hex: '#008080' },
    { code: '3940', name: 'Teal Medium', hex: '#2F4F4F' },
    { code: '3941', name: 'Teal Dark', hex: '#008080' },
    { code: '3942', name: 'Teal Very Dark', hex: '#2F4F4F' },
    { code: '3943', name: 'Green', hex: '#008000' },
    { code: '3944', name: 'Green Medium', hex: '#32CD32' },
    { code: '3945', name: 'Green Dark', hex: '#228B22' },
    { code: '3946', name: 'Green Very Dark', hex: '#006400' },
    { code: '3947', name: 'Forest Green', hex: '#228B22' },
    { code: '3948', name: 'Forest Green Medium', hex: '#32CD32' },
    { code: '3949', name: 'Forest Green Dark', hex: '#228B22' },
    { code: '3950', name: 'Forest Green Very Dark', hex: '#006400' },
    { code: '3951', name: 'Lime Green', hex: '#32CD32' },
    { code: '3952', name: 'Lime Green Medium', hex: '#9ACD32' },
    { code: '3953', name: 'Lime Green Dark', hex: '#32CD32' },
    { code: '3954', name: 'Lime Green Very Dark', hex: '#228B22' },
    { code: '3955', name: 'Yellow Green', hex: '#9ACD32' },
    { code: '3956', name: 'Yellow Green Medium', hex: '#ADFF2F' },
    { code: '3957', name: 'Yellow Green Dark', hex: '#9ACD32' },
    { code: '3958', name: 'Yellow Green Very Dark', hex: '#32CD32' },
    { code: '3959', name: 'Chartreuse', hex: '#7FFF00' },
    { code: '3960', name: 'Chartreuse Medium', hex: '#ADFF2F' },
    { code: '3961', name: 'Chartreuse Dark', hex: '#7FFF00' },
    { code: '3962', name: 'Chartreuse Very Dark', hex: '#9ACD32' },
    { code: '3963', name: 'Olive', hex: '#808000' },
    { code: '3964', name: 'Olive Medium', hex: '#9ACD32' },
    { code: '3965', name: 'Olive Dark', hex: '#808000' },
    { code: '3966', name: 'Olive Very Dark', hex: '#556B2F' },
    { code: '3967', name: 'Brown', hex: '#8B4513' },
    { code: '3968', name: 'Brown Medium', hex: '#A0522D' },
    { code: '3969', name: 'Brown Dark', hex: '#8B4513' },
    { code: '3970', name: 'Brown Very Dark', hex: '#654321' },
    { code: '3971', name: 'Tan', hex: '#D2B48C' },
    { code: '3972', name: 'Tan Medium', hex: '#BC9A6A' },
    { code: '3973', name: 'Tan Dark', hex: '#8B7355' },
    { code: '3974', name: 'Tan Very Dark', hex: '#654321' },
    { code: '3975', name: 'Beige', hex: '#F5F5DC' },
    { code: '3976', name: 'Beige Medium', hex: '#D2B48C' },
    { code: '3977', name: 'Beige Dark', hex: '#BC9A6A' },
    { code: '3978', name: 'Beige Very Dark', hex: '#8B7355' },
    { code: '3979', name: 'Cream', hex: '#FFF8DC' },
    { code: '3980', name: 'Cream Medium', hex: '#F5F5DC' },
    { code: '3981', name: 'Cream Dark', hex: '#D2B48C' },
    { code: '3982', name: 'Cream Very Dark', hex: '#BC9A6A' },
    { code: '3983', name: 'White', hex: '#FFFFFF' },
    { code: '3984', name: 'White Medium', hex: '#F5F5F5' },
    { code: '3985', name: 'White Dark', hex: '#E0E0E0' },
    { code: '3986', name: 'White Very Dark', hex: '#C0C0C0' },
    { code: '3987', name: 'Gray', hex: '#808080' },
    { code: '3988', name: 'Gray Medium', hex: '#A9A9A9' },
    { code: '3989', name: 'Gray Dark', hex: '#696969' },
    { code: '3990', name: 'Gray Very Dark', hex: '#2F2F2F' },
    { code: '3991', name: 'Silver', hex: '#C0C0C0' },
    { code: '3992', name: 'Silver Medium', hex: '#A9A9A9' },
    { code: '3993', name: 'Silver Dark', hex: '#808080' },
    { code: '3994', name: 'Silver Very Dark', hex: '#696969' }
];

class EmbroideryApp {
    constructor() {
        this.currentImage = null;
        this.uploadedImage = document.getElementById('uploadedImage');
        this.overlaySvg = document.getElementById('overlaySvg');
        
        // State Management
        this.state = {
            mode: 'line', // 'line' or 'area'
            stitchType: 'backstitch',
            color: '#ff0000',
            selections: [], // All user selections
            appliedStitches: [] // Applied stitches with properties
        };
        
        // Drawing state
        this.drawingState = {
            isDrawing: false,
            currentPath: null,
            currentPoints: [],
            currentPolygon: null,
            startPoint: null,
            previewElement: null
        };
        
        // Mouse tracking
        this.mouseState = {
            isDown: false,
            lastX: 0,
            lastY: 0,
            currentX: 0,
            currentY: 0
        };
        
        this.initializeEventListeners();
        this.populateDMCColors();
    }
    
    initializeEventListeners() {
        // File upload
        const uploadArea = document.getElementById('uploadArea');
        const imageInput = document.getElementById('imageInput');
        
        // Add click listener for the upload area (but not the button)
        uploadArea.addEventListener('click', (e) => {
            // Only trigger if not clicking on the button
            if (!e.target.classList.contains('upload-btn') && !e.target.closest('.upload-btn')) {
                imageInput.click();
            }
        });
        uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
        uploadArea.addEventListener('drop', this.handleDrop.bind(this));
        imageInput.addEventListener('change', this.handleFileSelect.bind(this));
        
        // Add click listener for the upload button
        const uploadBtn = document.querySelector('.upload-btn');
        if (uploadBtn) {
            uploadBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent triggering the upload area click
                imageInput.click();
            });
        }
        
        // Mode selection
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.state.mode = e.target.dataset.mode;
                
                // Show/hide appropriate instructions
                const lineInstructions = document.getElementById('lineInstructions');
                const fillInstructions = document.getElementById('fillInstructions');
                
                if (this.state.mode === 'line') {
                    lineInstructions.style.display = 'block';
                    fillInstructions.style.display = 'none';
                } else {
                    lineInstructions.style.display = 'none';
                    fillInstructions.style.display = 'block';
                }
                
                // Clear current selection when switching modes
                this.clearCurrentSelection();
                
                // Update stitch type options based on mode
                this.updateStitchTypes();
                
                // Update cursor class on SVG
                this.overlaySvg.classList.remove('line-mode', 'area-mode');
                this.overlaySvg.classList.add(this.state.mode + '-mode');
            });
        });
        
        // Stitch type
        document.getElementById('stitchType').addEventListener('change', (e) => {
            this.state.stitchType = e.target.value;
        });
        
        // Color picker
        document.getElementById('colorInput').addEventListener('change', (e) => {
            this.state.color = e.target.value;
        });
        
        // Logo click to go back to home
        document.getElementById('logo').addEventListener('click', this.chooseNewImage.bind(this));
        
        // Action buttons
        document.getElementById('applyEmbroidery').addEventListener('click', this.applyEmbroidery.bind(this));
        document.getElementById('clearCurrentSelection').addEventListener('click', this.clearCurrentSelection.bind(this));
        document.getElementById('clearAllSelections').addEventListener('click', this.clearAllSelections.bind(this));
        document.getElementById('clearAllStitches').addEventListener('click', this.clearAllStitches.bind(this));
        document.getElementById('resetImage').addEventListener('click', this.resetImage.bind(this));
        
        // Add export button
        this.addExportButton();
        
        // SVG overlay mouse events
        this.overlaySvg.addEventListener('mousedown', this.handleMouseDown.bind(this));
        this.overlaySvg.addEventListener('mousemove', this.handleMouseMove.bind(this));
        this.overlaySvg.addEventListener('mouseup', this.handleMouseUp.bind(this));
        this.overlaySvg.addEventListener('dblclick', this.handleDoubleClick.bind(this));
        this.overlaySvg.addEventListener('contextmenu', this.handleRightClick.bind(this));
        
        // Keyboard events
        window.addEventListener('keydown', this.handleKeydown.bind(this));
    }
    
    populateDMCColors() {
        const dmcContainer = document.getElementById('dmcColors');
        dmcColors.forEach(color => {
            const colorDiv = document.createElement('div');
            colorDiv.className = 'dmc-color';
            colorDiv.style.backgroundColor = color.hex;
            colorDiv.title = `DMC ${color.code} - ${color.name}`;
            colorDiv.addEventListener('click', () => {
                document.querySelectorAll('.dmc-color').forEach(c => c.classList.remove('selected'));
                colorDiv.classList.add('selected');
                this.state.color = color.hex;
                document.getElementById('colorInput').value = color.hex;
            });
            dmcContainer.appendChild(colorDiv);
        });
    }
    
    updateStitchTypes() {
        const stitchSelect = document.getElementById('stitchType');
        const currentValue = stitchSelect.value;
        
        // Clear existing options
        stitchSelect.innerHTML = '';
        
        if (this.selectionMode === 'line') {
            // Line stitches
            const lineStitches = [
                { value: 'backstitch', text: 'Backstitch' },
                { value: 'stem', text: 'Stem Stitch' },
                { value: 'split', text: 'Split Stitch' }
            ];
            
            lineStitches.forEach(stitch => {
                const option = document.createElement('option');
                option.value = stitch.value;
                option.textContent = stitch.text;
                stitchSelect.appendChild(option);
            });
            
            // Set default to backstitch if current selection is not a line stitch
            if (!['backstitch', 'stem', 'split'].includes(currentValue)) {
                this.state.stitchType = 'backstitch';
                stitchSelect.value = 'backstitch';
            }
        } else {
            // Fill stitches
            const fillStitches = [
                { value: 'satin', text: 'Satin Stitch' },
                { value: 'french', text: 'French Knots' }
            ];
            
            fillStitches.forEach(stitch => {
                const option = document.createElement('option');
                option.value = stitch.value;
                option.textContent = stitch.text;
                stitchSelect.appendChild(option);
            });
            
            // Set default to satin if current selection is not a fill stitch
            if (!['satin', 'french'].includes(currentValue)) {
                this.state.stitchType = 'satin';
                stitchSelect.value = 'satin';
            }
        }
    }
    
    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('dragover');
    }
    
    handleDragLeave(e) {
        e.currentTarget.classList.remove('dragover');
    }
    
    handleDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.loadImage(files[0]);
        }
    }
    
    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.loadImage(file);
        }
    }
    
    loadImage(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            this.uploadedImage.src = e.target.result;
            this.uploadedImage.onload = () => {
                this.setupSvgOverlay();
                document.getElementById('workspace').style.display = 'flex';
                document.querySelector('.upload-section').style.display = 'none';
            };
        };
        reader.readAsDataURL(file);
    }
    
    setupSvgOverlay() {
        // Get the actual displayed image dimensions
        const rect = this.uploadedImage.getBoundingClientRect();
        const width = this.uploadedImage.offsetWidth;
        const height = this.uploadedImage.offsetHeight;
        
        // Set SVG dimensions to match the image
        this.overlaySvg.setAttribute('width', width);
        this.overlaySvg.setAttribute('height', height);
        this.overlaySvg.style.width = width + 'px';
        this.overlaySvg.style.height = height + 'px';
        
        // Reset all state
        this.resetDrawingState();
        this.state.selections = [];
        this.state.appliedStitches = [];
        
        console.log('SVG overlay setup complete. Image dimensions:', width, 'x', height);
    }
    
    // Mouse event handlers
    handleMouseDown(e) {
        e.preventDefault();
        const rect = this.overlaySvg.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.mouseState.isDown = true;
        this.mouseState.lastX = x;
        this.mouseState.lastY = y;
        this.mouseState.currentX = x;
        this.mouseState.currentY = y;
        
        if (this.state.mode === 'line') {
            this.startLineDrawing(x, y);
        } else if (this.state.mode === 'area') {
            this.startAreaSelection(x, y);
        }
    }
    
    handleMouseMove(e) {
        if (!this.mouseState.isDown) return;
        
        const rect = this.overlaySvg.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.mouseState.currentX = x;
        this.mouseState.currentY = y;
        
        if (this.state.mode === 'line') {
            this.updateLineDrawing(x, y);
        } else if (this.state.mode === 'area') {
            this.updateAreaSelection(x, y);
        }
    }
    
    handleMouseUp(e) {
        if (!this.mouseState.isDown) return;
        
        this.mouseState.isDown = false;
        
        if (this.state.mode === 'line') {
            this.finishLineDrawing();
        } else if (this.state.mode === 'area') {
            this.finishAreaSelection();
        }
    }
    
    handleDoubleClick(e) {
        e.preventDefault();
        if (this.state.mode === 'area' && this.drawingState.currentPolygon) {
            this.completePolygon();
        }
    }
    
    handleRightClick(e) {
        e.preventDefault();
        this.cancelCurrentSelection();
    }
    
    // Line drawing methods
    startLineDrawing(x, y) {
        this.drawingState.isDrawing = true;
        this.drawingState.currentPoints = [{ x, y }];
        
        // Create preview path
        this.drawingState.previewElement = document.createElementNS("http://www.w3.org/2000/svg", "path");
        this.drawingState.previewElement.setAttribute("fill", "none");
        this.drawingState.previewElement.setAttribute("stroke", this.state.color);
        this.drawingState.previewElement.setAttribute("stroke-width", "3");
        this.drawingState.previewElement.setAttribute("stroke-linecap", "round");
        this.drawingState.previewElement.setAttribute("stroke-linejoin", "round");
        this.drawingState.previewElement.setAttribute("opacity", "0.7");
        this.drawingState.previewElement.setAttribute("d", `M ${x} ${y}`);
        
        this.overlaySvg.appendChild(this.drawingState.previewElement);
        console.log('Started line drawing at:', x, y);
    }
    
    updateLineDrawing(x, y) {
        if (!this.drawingState.isDrawing || !this.drawingState.previewElement) return;
        
        this.drawingState.currentPoints.push({ x, y });
        
        // Update path
        const pathData = this.drawingState.currentPoints.map((point, index) => 
            index === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`
        ).join(' ');
        
        this.drawingState.previewElement.setAttribute("d", pathData);
    }
    
    finishLineDrawing() {
        if (!this.drawingState.isDrawing || this.drawingState.currentPoints.length < 2) {
            this.cancelCurrentSelection();
            return;
        }
        
        // Store the completed line
        const selection = {
            id: Date.now(),
            type: 'line',
            points: [...this.drawingState.currentPoints],
            stitchType: this.state.stitchType,
            color: this.state.color,
            timestamp: new Date()
        };
        
        this.state.selections.push(selection);
        
        // Convert preview to final element
        this.drawingState.previewElement.setAttribute("opacity", "1");
        this.drawingState.previewElement.setAttribute("data-selection-id", selection.id);
        
        this.resetDrawingState();
        console.log('Finished line drawing with', selection.points.length, 'points');
    }
    
    // Area selection methods
    startAreaSelection(x, y) {
        this.drawingState.isDrawing = true;
        this.drawingState.currentPoints = [{ x, y }];
        this.drawingState.startPoint = { x, y };
        
        // Create preview polygon
        this.drawingState.previewElement = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
        this.drawingState.previewElement.setAttribute("fill", this.state.color);
        this.drawingState.previewElement.setAttribute("fill-opacity", "0.3");
        this.drawingState.previewElement.setAttribute("stroke", this.state.color);
        this.drawingState.previewElement.setAttribute("stroke-width", "2");
        this.drawingState.previewElement.setAttribute("stroke-dasharray", "5,5");
        
        this.overlaySvg.appendChild(this.drawingState.previewElement);
        console.log('Started area selection at:', x, y);
    }
    
    updateAreaSelection(x, y) {
        if (!this.drawingState.isDrawing || !this.drawingState.previewElement) return;
        
        // Update polygon points
        const points = [...this.drawingState.currentPoints, { x, y }];
        const pointsString = points.map(p => `${p.x},${p.y}`).join(' ');
        this.drawingState.previewElement.setAttribute("points", pointsString);
    }
    
    finishAreaSelection() {
        if (!this.drawingState.isDrawing || this.drawingState.currentPoints.length < 3) {
            this.cancelCurrentSelection();
            return;
        }
        
        // Add the current point to complete the polygon
        this.drawingState.currentPoints.push({
            x: this.mouseState.currentX,
            y: this.mouseState.currentY
        });
        
        // Store the completed area
        const selection = {
            id: Date.now(),
            type: 'area',
            points: [...this.drawingState.currentPoints],
            stitchType: this.state.stitchType,
            color: this.state.color,
            timestamp: new Date()
        };
        
        this.state.selections.push(selection);
        
        // Convert preview to final element
        this.drawingState.previewElement.setAttribute("fill-opacity", "0.5");
        this.drawingState.previewElement.setAttribute("stroke-dasharray", "none");
        this.drawingState.previewElement.setAttribute("data-selection-id", selection.id);
        
        this.resetDrawingState();
        console.log('Finished area selection with', selection.points.length, 'points');
    }
    
    completePolygon() {
        if (this.drawingState.currentPolygon && this.drawingState.currentPoints.length >= 3) {
            this.finishAreaSelection();
        }
    }
    
    cancelCurrentSelection() {
        if (this.drawingState.previewElement) {
            this.drawingState.previewElement.remove();
        }
        this.resetDrawingState();
        console.log('Cancelled current selection');
    }
    
    resetDrawingState() {
        this.drawingState.isDrawing = false;
        this.drawingState.currentPath = null;
        this.drawingState.currentPoints = [];
        this.drawingState.currentPolygon = null;
        this.drawingState.startPoint = null;
        this.drawingState.previewElement = null;
    }
    
    handleKeydown(e) {
        if (e.key === 'Enter' && this.drawingState.isDrawing) {
            if (this.state.mode === 'line') {
                this.finishLineDrawing();
            } else if (this.state.mode === 'area') {
                this.finishAreaSelection();
            }
        } else if (e.key === 'Escape') {
            this.cancelCurrentSelection();
        }
    }
    
    applyEmbroidery() {
        // Apply embroidery to all current selections
        if (this.state.selections.length === 0) {
            console.log('No selections to apply embroidery to');
            return;
        }
        
        // Convert selections to applied stitches
        this.state.selections.forEach(selection => {
            const stitch = {
                id: Date.now() + Math.random(),
                selectionId: selection.id,
                type: selection.type,
                points: selection.points,
                stitchType: selection.stitchType,
                color: selection.color,
                timestamp: new Date(),
                rendered: false
            };
            
            this.state.appliedStitches.push(stitch);
            this.renderStitch(stitch);
        });
        
        // Clear selections after applying
        this.clearAllSelections();
        console.log('Applied embroidery to', this.state.selections.length, 'selections');
    }
    
    renderStitch(stitch) {
        console.log('Rendering stitch:', stitch);
        
        switch (stitch.stitchType) {
            case 'backstitch':
                this.renderBackStitch(stitch);
                break;
            case 'stem':
                this.renderStemStitch(stitch);
                break;
            case 'split':
                this.renderSplitStitch(stitch);
                break;
            case 'satin':
                this.renderSatinStitch(stitch);
                break;
            case 'french':
                this.renderFrenchKnots(stitch);
                break;
            default:
                this.renderBasicStitch(stitch);
        }
        
        stitch.rendered = true;
    }
    
    renderBackStitch(stitch) {
        // Back stitch: dashed lines with small gaps
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', stitch.color);
        path.setAttribute('stroke-width', '3');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-dasharray', '8,4');
        
        const pathData = stitch.points.map((point, index) => 
            index === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`
        ).join(' ');
        
        path.setAttribute('d', pathData);
        path.setAttribute('data-stitch-id', stitch.id);
        this.overlaySvg.appendChild(path);
    }
    
    renderStemStitch(stitch) {
        // Stem stitch: overlapping curved segments
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', stitch.color);
        path.setAttribute('stroke-width', '4');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        
        // Create smooth curves between points
        let pathData = `M ${stitch.points[0].x} ${stitch.points[0].y}`;
        for (let i = 1; i < stitch.points.length; i++) {
            const prev = stitch.points[i - 1];
            const curr = stitch.points[i];
            const cp1x = prev.x + (curr.x - prev.x) * 0.3;
            const cp1y = prev.y + (curr.y - prev.y) * 0.3;
            const cp2x = prev.x + (curr.x - prev.x) * 0.7;
            const cp2y = prev.y + (curr.y - prev.y) * 0.7;
            pathData += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
        }
        
        path.setAttribute('d', pathData);
        path.setAttribute('data-stitch-id', stitch.id);
        this.overlaySvg.appendChild(path);
    }
    
    renderSplitStitch(stitch) {
        // Split stitch: continuous lines with slight texture
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', stitch.color);
        path.setAttribute('stroke-width', '3');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        path.setAttribute('stroke-dasharray', '2,1');
        
        const pathData = stitch.points.map((point, index) => 
            index === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`
        ).join(' ');
        
        path.setAttribute('d', pathData);
        path.setAttribute('data-stitch-id', stitch.id);
        this.overlaySvg.appendChild(path);
    }
    
    renderSatinStitch(stitch) {
        // Satin stitch: filled areas with parallel lines
        if (stitch.type === 'area' && stitch.points.length >= 3) {
            // Create filled polygon
            const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            polygon.setAttribute('fill', stitch.color);
            polygon.setAttribute('fill-opacity', '0.8');
            polygon.setAttribute('stroke', stitch.color);
            polygon.setAttribute('stroke-width', '1');
            
            const pointsString = stitch.points.map(p => `${p.x},${p.y}`).join(' ');
            polygon.setAttribute('points', pointsString);
            polygon.setAttribute('data-stitch-id', stitch.id);
            this.overlaySvg.appendChild(polygon);
            
            // Add parallel lines for texture
            this.addSatinLines(stitch);
        } else {
            // For lines, render as thick stroke
            this.renderBasicStitch(stitch);
        }
    }
    
    addSatinLines(stitch) {
        // Add parallel lines within the polygon for satin stitch texture
        const bounds = this.getPolygonBounds(stitch.points);
        const lineSpacing = 8;
        const numLines = Math.floor((bounds.height || bounds.width) / lineSpacing);
        
        for (let i = 0; i < numLines; i++) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('stroke', stitch.color);
            line.setAttribute('stroke-width', '2');
            line.setAttribute('stroke-opacity', '0.6');
            line.setAttribute('data-stitch-id', stitch.id);
            
            if (bounds.width > bounds.height) {
                // Horizontal lines
                const y = bounds.minY + (i * lineSpacing);
                line.setAttribute('x1', bounds.minX);
                line.setAttribute('y1', y);
                line.setAttribute('x2', bounds.maxX);
                line.setAttribute('y2', y);
            } else {
                // Vertical lines
                const x = bounds.minX + (i * lineSpacing);
                line.setAttribute('x1', x);
                line.setAttribute('y1', bounds.minY);
                line.setAttribute('x2', x);
                line.setAttribute('y2', bounds.maxY);
            }
            
            this.overlaySvg.appendChild(line);
        }
    }
    
    renderFrenchKnots(stitch) {
        // French knots: small circles/dots clustered in selected areas
        if (stitch.type === 'area' && stitch.points.length >= 3) {
            const bounds = this.getPolygonBounds(stitch.points);
            const knotSpacing = 12;
            const numKnotsX = Math.floor(bounds.width / knotSpacing);
            const numKnotsY = Math.floor(bounds.height / knotSpacing);
            
            for (let x = 0; x < numKnotsX; x++) {
                for (let y = 0; y < numKnotsY; y++) {
                    const knotX = bounds.minX + (x * knotSpacing) + (Math.random() * 4 - 2);
                    const knotY = bounds.minY + (y * knotSpacing) + (Math.random() * 4 - 2);
                    
                    if (this.isPointInPolygon({ x: knotX, y: knotY }, stitch.points)) {
                        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                        circle.setAttribute('cx', knotX);
                        circle.setAttribute('cy', knotY);
                        circle.setAttribute('r', '3');
                        circle.setAttribute('fill', stitch.color);
                        circle.setAttribute('data-stitch-id', stitch.id);
                        this.overlaySvg.appendChild(circle);
                    }
                }
            }
        } else {
            // For lines, add knots along the path
            stitch.points.forEach((point, index) => {
                if (index % 3 === 0) { // Every third point
                    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                    circle.setAttribute('cx', point.x);
                    circle.setAttribute('cy', point.y);
                    circle.setAttribute('r', '4');
                    circle.setAttribute('fill', stitch.color);
                    circle.setAttribute('data-stitch-id', stitch.id);
                    this.overlaySvg.appendChild(circle);
                }
            });
        }
    }
    
    renderBasicStitch(stitch) {
        // Basic stitch rendering for fallback
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', stitch.color);
        path.setAttribute('stroke-width', '4');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        
        const pathData = stitch.points.map((point, index) => 
            index === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`
        ).join(' ');
        
        path.setAttribute('d', pathData);
        path.setAttribute('data-stitch-id', stitch.id);
        this.overlaySvg.appendChild(path);
    }
    
    getPolygonBounds(points) {
        const xs = points.map(p => p.x);
        const ys = points.map(p => p.y);
        return {
            minX: Math.min(...xs),
            maxX: Math.max(...xs),
            minY: Math.min(...ys),
            maxY: Math.max(...ys),
            width: Math.max(...xs) - Math.min(...xs),
            height: Math.max(...ys) - Math.min(...ys)
        };
    }
    
    isPointInPolygon(point, polygon) {
        // Ray casting algorithm to check if point is inside polygon
        let inside = false;
        for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
            if (((polygon[i].y > point.y) !== (polygon[j].y > point.y)) &&
                (point.x < (polygon[j].x - polygon[i].x) * (point.y - polygon[i].y) / (polygon[j].y - polygon[i].y) + polygon[i].x)) {
                inside = !inside;
            }
        }
        return inside;
    }
    
    clearCurrentSelection() {
        // Clear current selection being drawn
        this.cancelCurrentSelection();
        console.log('Cleared current selection');
    }
    
    clearAllSelections() {
        // Clear all selections (but keep applied stitches)
        this.state.selections = [];
        this.removeSelectionElements();
        console.log('Cleared all selections');
    }
    
    clearAllStitches() {
        // Clear all applied stitches
        this.state.appliedStitches = [];
        this.removeStitchElements();
        console.log('Cleared all stitches');
    }
    
    resetImage() {
        // Clear everything
        this.overlaySvg.innerHTML = '';
        this.state.selections = [];
        this.state.appliedStitches = [];
        this.resetDrawingState();
        console.log('Reset image - cleared all drawings and stitches');
    }
    
    removeSelectionElements() {
        // Remove all selection preview elements
        const selectionElements = this.overlaySvg.querySelectorAll('[data-selection-id]');
        selectionElements.forEach(el => el.remove());
    }
    
    removeStitchElements() {
        // Remove all stitch elements
        const stitchElements = this.overlaySvg.querySelectorAll('[data-stitch-id]');
        stitchElements.forEach(el => el.remove());
    }
    
    addExportButton() {
        const actionsSection = document.querySelector('.control-section:last-child');
        const exportBtn = document.createElement('button');
        exportBtn.className = 'action-btn';
        exportBtn.textContent = 'Export Design';
        exportBtn.addEventListener('click', this.exportDesign.bind(this));
        actionsSection.appendChild(exportBtn);
    }
    
    exportDesign() {
        if (this.state.appliedStitches.length === 0) {
            alert('No embroidery stitches to export. Please create some selections and apply embroidery first.');
            return;
        }
        
        // Create SVG export
        const svgData = this.createExportSVG();
        this.downloadSVG(svgData, 'embroidery-design.svg');
        
        console.log('Exporting design with', this.state.appliedStitches.length, 'stitches');
        console.log('Stitches:', this.state.appliedStitches);
    }
    
    createExportSVG() {
        // Create a clean SVG with just the stitches
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', this.overlaySvg.getAttribute('width'));
        svg.setAttribute('height', this.overlaySvg.getAttribute('height'));
        svg.setAttribute('viewBox', `0 0 ${this.overlaySvg.getAttribute('width')} ${this.overlaySvg.getAttribute('height')}`);
        
        // Add background image if available
        if (this.uploadedImage.src) {
            const image = document.createElementNS('http://www.w3.org/2000/svg', 'image');
            image.setAttribute('href', this.uploadedImage.src);
            image.setAttribute('width', this.overlaySvg.getAttribute('width'));
            image.setAttribute('height', this.overlaySvg.getAttribute('height'));
            image.setAttribute('opacity', '0.3');
            svg.appendChild(image);
        }
        
        // Add all stitch elements
        const stitchElements = this.overlaySvg.querySelectorAll('[data-stitch-id]');
        stitchElements.forEach(element => {
            const clonedElement = element.cloneNode(true);
            svg.appendChild(clonedElement);
        });
        
        return new XMLSerializer().serializeToString(svg);
    }
    
    downloadSVG(svgData, filename) {
        const blob = new Blob([svgData], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    chooseNewImage() {
        // Reset all data
        this.currentImage = null;
        this.state.selections = [];
        this.state.appliedStitches = [];
        this.resetDrawingState();
        
        // Clear SVG overlay
        this.overlaySvg.innerHTML = '';
        
        // Hide workspace and show upload section
        document.getElementById('workspace').style.display = 'none';
        document.querySelector('.upload-section').style.display = 'block';
        
        // Clear file input
        document.getElementById('imageInput').value = '';
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new EmbroideryApp();
});