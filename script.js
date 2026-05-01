// ==================== STATE ====================
        let state = {
            platform: 'facebook',
            ratio: '1:1',
            cover: null,
            canvasWidth: 1080,
            canvasHeight: 1080,
            displayWidth: 540,
            displayHeight: 540,
            zoom: 1,
            bgType: 'color',
            bgColorType: 'solid',
            bgColor: '#1A1A2E',
            gradientColor1: '#6C5CE7',
            gradientColor2: '#00CEC9',
            gradientAngle: 135,
            bgImage: null,
            bgImageFilters: {
                brightness: 100,
                contrast: 100,
                darkness: 0,
                blur: 0,
                opacity: 100,
                sepia: 0,
                warmth: 0,
                tint: 0,
                hue: 0,
                saturation: 100,
                size: 100,
                posX: 50,
                posY: 50
            },
            layers: [],
            selectedLayerId: null,
            layerIdCounter: 0,
            undoStack: [],
            textStyles: {
                bold: false,
                italic: false,
                underline: false,
                strike: false
            },
            textAlign: 'center',
            textColorType: 'solid',
            textColor: '#FFFFFF',
            textGradColor1: '#FFFFFF',
            textGradColor2: '#6C5CE7',
            textGradAngle: 90,
            textBgColor: '#000000',
            textBgOpacity: 70,
            hasTextBg: true,
            hasShadow: false,
            shadowX: 2,
            shadowY: 2,
            shadowBlur: 5,
            shadowColor: '#000000',
            is3D: false,
            depth3D: 5,
            textWrap: true
        };

        // ==================== PLATFORM RATIOS ====================
        const platformRatios = {
            facebook: {
                post: { '1:1': [1080, 1080], '4:5': [1080, 1350], '16:9': [1200, 675], '9:16': [675, 1200], '3:4': [1080, 1440] },
                cover: { 'fb-cover': [851, 315] }
            },
            twitter: {
                post: { '1:1': [1080, 1080], '4:5': [1080, 1350], '16:9': [1200, 675], '9:16': [675, 1200], '3:4': [1080, 1440] },
                cover: { 'tw-cover': [1500, 500] }
            },
            instagram: {
                post: { '1:1': [1080, 1080], '4:5': [1080, 1350], '16:9': [1080, 608], '9:16': [1080, 1920], '3:4': [1080, 1440] },
                cover: {}
            },
            youtube: {
                post: { '1:1': [1080, 1080], '4:5': [1080, 1350], '16:9': [1280, 720], '9:16': [720, 1280], '3:4': [1080, 1440] },
                cover: { 'yt-cover': [2560, 1440] }
            },
            x: {
                post: { '1:1': [1080, 1080], '4:5': [1080, 1350], '16:9': [1200, 675], '9:16': [675, 1200], '3:4': [1080, 1440] },
                cover: { 'tw-cover': [1500, 500] }
            },
            whatsapp: {
                post: { '1:1': [1080, 1080], '4:5': [1080, 1350], '16:9': [1080, 608], '9:16': [1080, 1920], '3:4': [1080, 1440] },
                cover: {}
            }
        };

        const coverSizes = {
            'fb-cover': [851, 315],
            'yt-cover': [2560, 1440],
            'tw-cover': [1500, 500]
        };

        // ==================== INITIALIZATION ====================
        function init() {
            generateColorPresets();
            generateGradientPresets();
            updateCanvas();
            renderLayers();
        }

        // ==================== COLOR PRESETS ====================
        function generateColorPresets() {
            const presets = [
                '#1A1A2E', '#16213E', '#0F3460', '#533483',
                '#E94560', '#FF6B6B', '#EE5A24', '#F9CA24',
                '#6AB04C', '#009432', '#00CEC9', '#0652DD',
                '#1B1464', '#6C5CE7', '#A3CB38', '#FDA085',
                '#FFFFFF', '#2D3436', '#636E72', '#B2BEC3',
                '#FF7675', '#74B9FF', '#A29BFE', '#55EFC4',
                '#FDCB6E', '#E17055', '#00B894', '#0984E3'
            ];

            const container = document.getElementById('colorPresets');
            presets.forEach(color => {
                const div = document.createElement('div');
                div.className = 'color-preset';
                div.style.background = color;
                div.onclick = () => {
                    document.querySelectorAll('.color-preset').forEach(p => p.classList.remove('active'));
                    div.classList.add('active');
                    updateBgColor(color);
                };
                container.appendChild(div);
            });
        }

        function generateGradientPresets() {
            const presets = [
                { colors: ['#6C5CE7', '#00CEC9'], angle: 135 },
                { colors: ['#FF6B6B', '#FEE140'], angle: 135 },
                { colors: ['#A8E6CF', '#88D8B0'], angle: 135 },
                { colors: ['#FF9A9E', '#FAD0C4'], angle: 135 },
                { colors: ['#667EEA', '#764BA2'], angle: 135 },
                { colors: ['#F093FB', '#F5576C'], angle: 135 },
                { colors: ['#4FACFE', '#00F2FE'], angle: 135 },
                { colors: ['#43E97B', '#38F9D7'], angle: 135 },
                { colors: ['#FA709A', '#FEE140'], angle: 135 },
                { colors: ['#A18CD1', '#FBC2EB'], angle: 135 },
                { colors: ['#FAD0C4', '#FFD1FF'], angle: 135 },
                { colors: ['#84FAB0', '#8FD3F4'], angle: 135 }
            ];

            const container = document.getElementById('gradientPresets');
            presets.forEach((preset, i) => {
                const div = document.createElement('div');
                div.className = 'gradient-preset';
                div.style.background = `linear-gradient(${preset.angle}deg, ${preset.colors[0]}, ${preset.colors[1]})`;
                div.onclick = () => {
                    document.querySelectorAll('.gradient-preset').forEach(p => p.classList.remove('active'));
                    div.classList.add('active');
                    document.getElementById('gradientColor1').value = preset.colors[0];
                    document.getElementById('gradientColor2').value = preset.colors[1];
                    document.getElementById('gradientAngle').value = preset.angle;
                    state.gradientColor1 = preset.colors[0];
                    state.gradientColor2 = preset.colors[1];
                    state.gradientAngle = preset.angle;
                    document.getElementById('angleValue').textContent = preset.angle + '°';
                    updateGradient();
                };
                container.appendChild(div);
            });
        }

        // ==================== TAB SWITCHING ====================
        function switchTab(btn) {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
        }

        // ==================== PLATFORM SELECTION ====================
        function selectPlatform(btn) {
            document.querySelectorAll('.platform-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.platform = btn.dataset.platform;

            // Reset to default ratio for platform
            if (state.cover) {
                state.cover = null;
                document.querySelectorAll('#coverButtons .ratio-btn').forEach(b => b.classList.remove('active'));
            }

            // Set appropriate default ratio
            const defaultRatio = state.platform === 'instagram' ? '4:5' : '1:1';
            document.querySelectorAll('#ratioButtons .ratio-btn').forEach(b => {
                b.classList.toggle('active', b.dataset.ratio === defaultRatio);
            });
            state.ratio = defaultRatio;
            updateCanvas();
        }

        // ==================== RATIO SELECTION ====================
        function selectRatio(btn) {
            document.querySelectorAll('#ratioButtons .ratio-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.ratio = btn.dataset.ratio;
            state.cover = null;
            document.querySelectorAll('#coverButtons .ratio-btn').forEach(b => b.classList.remove('active'));
            updateCanvas();
        }

        // ==================== COVER PHOTO SELECTION ====================
        function selectCover(btn) {
            document.querySelectorAll('#coverButtons .ratio-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.cover = btn.dataset.cover;

            const sizes = coverSizes[state.cover];
            if (sizes) {
                state.canvasWidth = sizes[0];
                state.canvasHeight = sizes[1];
                updateCanvasDisplay();
            }
        }

        // ==================== CANVAS UPDATE ====================
        function updateCanvas() {
            if (state.cover) {
                const sizes = coverSizes[state.cover];
                state.canvasWidth = sizes[0];
                state.canvasHeight = sizes[1];
            } else {
                const ratios = platformRatios[state.platform]?.post?.[state.ratio] || [1080, 1080];
                state.canvasWidth = ratios[0];
                state.canvasHeight = ratios[1];
            }

            updateCanvasDisplay();
            updateCanvasBg();
        }

        function updateCanvasDisplay() {
            let maxDisplayWidth, maxDisplayHeight;
            if (window.innerWidth <= 900) {
                const canvasArea = document.getElementById('canvasArea');
                maxDisplayWidth = window.innerWidth - 20;
                maxDisplayHeight = canvasArea ? canvasArea.clientHeight - 80 : window.innerHeight * 0.45;
            } else {
                maxDisplayWidth = Math.min(700, window.innerWidth - 420);
                maxDisplayHeight = window.innerHeight - 180;
            }

            const scale = Math.min(
                maxDisplayWidth / state.canvasWidth,
                maxDisplayHeight / state.canvasHeight,
                1
            ) * state.zoom;

            state.displayWidth = state.canvasWidth * scale;
            state.displayHeight = state.canvasHeight * scale;

            const canvas = document.getElementById('canvas');
            canvas.style.width = state.displayWidth + 'px';
            canvas.style.height = state.displayHeight + 'px';

            document.getElementById('canvasDims').textContent = `${state.canvasWidth} × ${state.canvasHeight}`;
            document.getElementById('sizeIndicator').textContent = `${state.canvasWidth} × ${state.canvasHeight} px`;

            // Update all layer positions and sizes
            updateLayerPositions();
        }

        function updateCanvasBg() {
            const bg = document.getElementById('canvasBg');
            bg.innerHTML = ''; // Clear any background image element

            if (state.bgType === 'color') {
                if (state.bgColorType === 'solid') {
                    bg.style.background = state.bgColor;
                } else {
                    bg.style.background = `linear-gradient(${state.gradientAngle}deg, ${state.gradientColor1}, ${state.gradientColor2})`;
                }
            } else if (state.bgType === 'image' && state.bgImage) {
                updateBgImageFilter();
            }
        }

        // ==================== BACKGROUND COLOR ====================
        function switchBgType(btn) {
            document.querySelectorAll('.bg-type-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.bgType = btn.dataset.bgtype;

            document.getElementById('colorControls').style.display = state.bgType === 'color' ? 'block' : 'none';
            document.getElementById('imageControls').style.display = state.bgType === 'image' ? 'block' : 'none';

            updateCanvasBg();
        }

        function switchColorType(btn, type) {
            document.querySelectorAll('#colorControls .color-type-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.bgColorType = type;

            document.getElementById('solidColorControls').style.display = type === 'solid' ? 'block' : 'none';
            document.getElementById('gradientColorControls').classList.toggle('active', type === 'gradient');

            updateCanvasBg();
        }

        function updateBgColor(color) {
            state.bgColor = color;
            document.getElementById('bgColor').value = color;
            document.getElementById('bgColorHex').value = color;
            updateCanvasBg();
        }

        function updateBgColorFromHex(hex) {
            if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
                updateBgColor(hex);
            }
        }

        // ==================== GRADIENT CONTROLS ====================
        function updateGradient() {
            state.gradientColor1 = document.getElementById('gradientColor1').value;
            state.gradientColor2 = document.getElementById('gradientColor2').value;
            state.gradientAngle = document.getElementById('gradientAngle').value;
            document.getElementById('angleValue').textContent = state.gradientAngle + '°';
            updateCanvasBg();
        }

        // ==================== BACKGROUND IMAGE ====================
        function handleBgImageUpload(input) {
            if (input.files && input.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    state.bgImage = e.target.result;
                    document.getElementById('bgPreviewImg').src = e.target.result;
                    document.getElementById('bgImagePreview').style.display = 'block';
                    updateBgImageFilter();
                };
                reader.readAsDataURL(input.files[0]);
            }
        }

        function updateBgImageFilter() {
            if (!state.bgImage) return;

            const filters = state.bgImageFilters;
            filters.brightness = parseInt(document.getElementById('brightness').value);
            filters.contrast = parseInt(document.getElementById('contrast').value);
            filters.darkness = parseInt(document.getElementById('darkness').value);
            filters.blur = parseInt(document.getElementById('blur').value);
            filters.opacity = parseInt(document.getElementById('bgOpacity').value);
            filters.sepia = parseInt(document.getElementById('sepia').value);
            filters.warmth = parseInt(document.getElementById('warmth').value);
            filters.tint = parseInt(document.getElementById('tint').value);
            filters.hue = parseInt(document.getElementById('hue').value);
            filters.saturation = parseInt(document.getElementById('saturation').value);
            filters.size = parseInt(document.getElementById('imageSize').value);
            filters.posX = parseInt(document.getElementById('posX').value);
            filters.posY = parseInt(document.getElementById('posY').value);

            // Update display values
            document.getElementById('brightnessVal').textContent = filters.brightness + '%';
            document.getElementById('contrastVal').textContent = filters.contrast + '%';
            document.getElementById('darknessVal').textContent = filters.darkness + '%';
            document.getElementById('blurVal').textContent = filters.blur + 'px';
            document.getElementById('bgOpacityVal').textContent = filters.opacity + '%';
            document.getElementById('sepiaVal').textContent = filters.sepia + '%';
            document.getElementById('warmthVal').textContent = filters.warmth + '%';
            document.getElementById('tintVal').textContent = filters.tint + '%';
            document.getElementById('hueVal').textContent = filters.hue + '°';
            document.getElementById('saturationVal').textContent = filters.saturation + '%';
            document.getElementById('imageSizeVal').textContent = filters.size + '%';
            document.getElementById('posXVal').textContent = filters.posX + '%';
            document.getElementById('posYVal').textContent = filters.posY + '%';

            const bg = document.getElementById('canvasBg');
            const darknessVal = 1 - (filters.darkness / 100);
            const warmthVal = filters.warmth / 100;
            const tintVal = filters.tint / 100;

            bg.style.background = `linear-gradient(${filters.hue}deg, 
                rgba(255, ${200 - warmthVal * 100}, ${180 - tintVal * 100}, ${darknessVal}), 
                rgba(${200 - tintVal * 100}, ${180 + warmthVal * 50}, 255, ${darknessVal}))`;
            
            const filterStr = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) blur(${filters.blur}px) opacity(${filters.opacity}%) sepia(${filters.sepia}%) saturate(${filters.saturation}%)`;
            
            let bgImg = bg.querySelector('.canvas-bg-image');
            if (!bgImg) {
                bgImg = document.createElement('img');
                bgImg.className = 'canvas-bg-image';
                bgImg.draggable = false;
                bg.appendChild(bgImg);
            }
            if (bgImg.src !== state.bgImage) bgImg.src = state.bgImage;
            bgImg.style.filter = filterStr;
            bgImg.style.width = filters.size + '%';
            bgImg.style.height = filters.size + '%';
            bgImg.style.objectFit = 'cover';
            bgImg.style.left = (filters.posX - filters.size / 2) + '%';
            bgImg.style.top = (filters.posY - filters.size / 2) + '%';
        }

        function adjustSlider(id, amount) {
            const slider = document.getElementById(id);
            let newVal = parseInt(slider.value) + amount;
            newVal = Math.max(parseInt(slider.min), Math.min(parseInt(slider.max), newVal));
            slider.value = newVal;
            updateBgImageFilter();
        }

        // ==================== TEXT PROPERTIES ====================
        function updateSelectedText() {
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;

            layer.content = document.getElementById('textContent').value;
            layer.fontFamily = document.getElementById('fontFamily').value;
            renderLayerOnCanvas(layer);
        }

        function updateTextSize(value) {
            document.getElementById('textSizeVal').textContent = value + 'px';
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;

            layer.fontSize = parseInt(value);
            renderLayerOnCanvas(layer);
        }

        function adjustTextSize(amount) {
            const slider = document.getElementById('textSize');
            let newVal = parseInt(slider.value) + amount;
            newVal = Math.max(8, Math.min(200, newVal));
            slider.value = newVal;
            updateTextSize(newVal);
        }

        function toggleStyle(style) {
            state.textStyles[style] = !state.textStyles[style];
            document.getElementById(style + 'Btn').classList.toggle('active', state.textStyles[style]);

            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;

            layer.styles = { ...state.textStyles };
            renderLayerOnCanvas(layer);
        }

        function setTextAlign(align) {
            state.textAlign = align;
            document.querySelectorAll('.align-btn').forEach(b => b.classList.remove('active'));
            document.getElementById('align' + align.charAt(0).toUpperCase() + align.slice(1)).classList.add('active');

            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;

            layer.textAlign = align;
            renderLayerOnCanvas(layer);
        }

        function switchTextColorType(btn, type) {
            document.querySelectorAll('#textSolidColor, #textGradientColor').forEach(el => {
                el.style.display = 'none';
            });
            document.querySelectorAll('.tab-section:last-of-type .color-type-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.textColorType = type;

            if (type === 'solid') {
                document.getElementById('textSolidColor').style.display = 'block';
            } else {
                document.getElementById('textGradientColor').style.display = 'block';
            }

            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;

            layer.colorType = type;
            renderLayerOnCanvas(layer);
        }

        function updateTextColor() {
            state.textColor = document.getElementById('textColor').value;
            document.getElementById('textColorHex').value = state.textColor;
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;
            layer.color = state.textColor;
            renderLayerOnCanvas(layer);
        }

        function updateTextColorFromHex(hex) {
            if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
                state.textColor = hex;
                document.getElementById('textColor').value = hex;
                updateTextColor();
            }
        }

        function updateTextGradient() {
            state.textGradColor1 = document.getElementById('textGradColor1').value;
            state.textGradColor2 = document.getElementById('textGradColor2').value;
            state.textGradAngle = document.getElementById('textGradAngle').value;
            document.getElementById('textGradAngleVal').textContent = state.textGradAngle + '°';
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;
            renderLayerOnCanvas(layer);
        }

        function updateTextBgColor() {
            state.textBgColor = document.getElementById('textBgColor').value;
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;
            layer.bgColor = state.textBgColor;
            renderLayerOnCanvas(layer);
        }

        function updateTextBgOpacity(value) {
            document.getElementById('textBgOpacityVal').textContent = value + '%';
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;
            layer.bgOpacity = parseInt(value);
            renderLayerOnCanvas(layer);
        }

        function toggleTextBg(checked) {
            state.hasTextBg = checked;
            const bgColorContainer = document.getElementById('textBgColorContainer');
            const bgOpacityContainer = document.getElementById('textBgOpacityContainer');
            
            if (bgColorContainer) {
                bgColorContainer.style.opacity = checked ? '1' : '0.4';
                bgColorContainer.style.pointerEvents = checked ? 'auto' : 'none';
            }
            if (bgOpacityContainer) {
                bgOpacityContainer.style.opacity = checked ? '1' : '0.4';
                bgOpacityContainer.style.pointerEvents = checked ? 'auto' : 'none';
            }

            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;

            layer.hasBg = checked;
            renderLayerOnCanvas(layer);
        }

        function adjustTextBgOpacity(amount) {
            const slider = document.getElementById('textBgOpacity');
            let newVal = parseInt(slider.value) + amount;
            newVal = Math.max(0, Math.min(100, newVal));
            slider.value = newVal;
            updateTextBgOpacity(newVal);
        }

        function updateLineHeight(value) {
            document.getElementById('lineHeightVal').textContent = parseFloat(value).toFixed(1);
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;
            layer.lineHeight = parseFloat(value);
            renderLayerOnCanvas(layer);
        }

        function adjustLineHeight(amount) {
            const slider = document.getElementById('lineHeight');
            let newVal = parseFloat(slider.value) + amount;
            newVal = Math.max(0.5, Math.min(4, newVal));
            slider.value = newVal.toFixed(1);
            updateLineHeight(newVal);
        }

        function updateLetterSpacing(value) {
            document.getElementById('letterSpacingVal').textContent = value + 'px';
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;
            layer.letterSpacing = parseFloat(value);
            renderLayerOnCanvas(layer);
        }

        function adjustLetterSpacing(amount) {
            const slider = document.getElementById('letterSpacing');
            let newVal = parseFloat(slider.value) + amount;
            newVal = Math.max(-5, Math.min(30, newVal));
            slider.value = newVal;
            updateLetterSpacing(newVal);
        }

        // ==================== ADVANCED TEXT STYLING ====================
        function updateTextShadow() {
            const hasShadow = document.getElementById('textShadowToggle').checked;
            document.getElementById('shadowControls').style.display = hasShadow ? 'block' : 'none';
            
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;

            layer.hasShadow = hasShadow;
            layer.shadowX = parseInt(document.getElementById('shadowX').value);
            layer.shadowY = parseInt(document.getElementById('shadowY').value);
            layer.shadowBlur = parseInt(document.getElementById('shadowBlur').value);
            layer.shadowColor = document.getElementById('shadowColor').value;
            
            renderLayerOnCanvas(layer);
        }

        function toggle3D() {
            const is3D = document.getElementById('text3DToggle').checked;
            document.getElementById('depthControl').style.display = is3D ? 'block' : 'none';

            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;

            layer.is3D = is3D;
            layer.depth3D = parseInt(document.getElementById('text3DDepth').value);
            
            renderLayerOnCanvas(layer);
        }

        function applyShadowTemplate(type) {
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;

            layer.is3D = false;
            layer.hasShadow = true;
            
            switch(type) {
                case 'glow':
                    layer.shadowX = 0; layer.shadowY = 0; layer.shadowBlur = 15; layer.shadowColor = '#6C5CE7';
                    break;
                case 'drop':
                    layer.shadowX = 5; layer.shadowY = 5; layer.shadowBlur = 10; layer.shadowColor = 'rgba(0,0,0,0.5)';
                    break;
                case 'hard':
                    layer.shadowX = 4; layer.shadowY = 4; layer.shadowBlur = 0; layer.shadowColor = '#000000';
                    break;
                case 'retro':
                    layer.is3D = true; layer.depth3D = 6; layer.hasShadow = false;
                    break;
                case 'long':
                    layer.shadowX = 20; layer.shadowY = 20; layer.shadowBlur = 0; layer.shadowColor = 'rgba(0,0,0,0.2)';
                    break;
                case 'none':
                    layer.hasShadow = false; layer.is3D = false;
                    break;
            }

            // Update UI
            document.getElementById('textShadowToggle').checked = layer.hasShadow;
            document.getElementById('text3DToggle').checked = layer.is3D;
            document.getElementById('shadowX').value = layer.shadowX || 0;
            document.getElementById('shadowY').value = layer.shadowY || 0;
            document.getElementById('shadowBlur').value = layer.shadowBlur || 0;
            document.getElementById('shadowColor').value = layer.shadowColor || '#000000';
            document.getElementById('text3DDepth').value = layer.depth3D || 5;
            
            updateTextShadow();
            toggle3D();
        }

        function importFont() {
            const fontName = document.getElementById('customFontName').value.trim();
            if (!fontName) return;

            const link = document.createElement('link');
            link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(/ /g, '+')}:wght@400;700&display=swap`;
            link.rel = 'stylesheet';
            document.head.appendChild(link);

            // Add to select
            const select = document.getElementById('fontFamily');
            const option = document.createElement('option');
            option.value = fontName;
            option.textContent = fontName + ' (Custom)';
            option.selected = true;
            select.appendChild(option);

            updateSelectedText();
            showNotification(`Font "${fontName}" added!`, 'success');
            document.getElementById('customFontName').value = '';
        }

        function toggleTextWrap(checked) {
            state.textWrap = checked;
            if (!state.selectedLayerId) return;
            const layer = state.layers.find(l => l.id === state.selectedLayerId);
            if (!layer || layer.type !== 'text') return;
            layer.textWrap = checked;
            renderLayerOnCanvas(layer);
        }

        // ==================== ADD TEXT TO CANVAS ====================
        function addTextToCanvas() {
            const id = ++state.layerIdCounter;
            const layer = {
                id: id,
                type: 'text',
                content: document.getElementById('textContent').value || 'Your Text Here',
                fontSize: parseInt(document.getElementById('textSize').value),
                fontFamily: document.getElementById('fontFamily').value,
                color: document.getElementById('textColor').value,
                colorType: state.textColorType,
                textGradColor1: document.getElementById('textGradColor1').value,
                textGradColor2: document.getElementById('textGradColor2').value,
                textGradAngle: parseInt(document.getElementById('textGradAngle').value),
                styles: { ...state.textStyles },
                textAlign: state.textAlign,
                bgColor: document.getElementById('textBgColor').value,
                bgOpacity: parseInt(document.getElementById('textBgOpacity').value),
                hasBg: document.getElementById('textBgToggle').checked,
                hasShadow: document.getElementById('textShadowToggle').checked,
                shadowX: parseInt(document.getElementById('shadowX').value),
                shadowY: parseInt(document.getElementById('shadowY').value),
                shadowBlur: parseInt(document.getElementById('shadowBlur').value),
                shadowColor: document.getElementById('shadowColor').value,
                is3D: document.getElementById('text3DToggle').checked,
                depth3D: parseInt(document.getElementById('text3DDepth').value),
                textWrap: document.getElementById('textWrapToggle').checked,
                lineHeight: parseFloat(document.getElementById('lineHeight').value),
                letterSpacing: parseFloat(document.getElementById('letterSpacing').value),
                x: state.canvasWidth / 2,
                y: state.canvasHeight / 2,
                width: 300,
                visible: true,
                zIndex: state.layers.length + 1
            };

            state.layers.push(layer);
            state.selectedLayerId = id;
            renderLayerOnCanvas(layer);
            renderLayers();
            selectLayerInUI(id);
            showNotification('Text layer added!', 'success');
        }

        function addImageLayer(src) {
            const id = ++state.layerIdCounter;
            const layer = {
                id: id,
                type: 'image',
                src: src,
                x: state.canvasWidth / 2,
                y: state.canvasHeight / 2,
                width: 300,
                height: 200,
                visible: true,
                zIndex: state.layers.length + 1
            };

            state.layers.push(layer);
            state.selectedLayerId = id;
            renderLayerOnCanvas(layer);
            renderLayers();
            selectLayerInUI(id);
            showNotification('Image layer added!', 'success');
        }

        // ==================== RENDER LAYER ON CANVAS ====================
        function renderLayerOnCanvas(layer) {
            const container = document.getElementById('canvasContent');
            const scale = state.displayWidth / state.canvasWidth;
            
            let div = document.getElementById('layer-' + layer.id);
            const isNew = !div;
            
            if (!layer.visible) {
                if (div) div.style.display = 'none';
                return;
            }
            
            if (isNew) {
                div = document.createElement('div');
                div.id = 'layer-' + layer.id;
            }
            div.style.display = 'block';
            div.style.zIndex = layer.zIndex;

            if (layer.type === 'text') {
                div.className = 'canvas-text' + (state.selectedLayerId === layer.id ? ' selected' : '');
                div.style.left = (layer.x * scale - (layer.textWrap ? layer.width * scale / 2 : 0)) + 'px';
                div.style.top = (layer.y * scale - 30) + 'px';
                div.style.fontSize = (layer.fontSize * scale) + 'px';
                div.style.fontFamily = layer.fontFamily;
                div.style.textAlign = layer.textAlign;
                div.style.lineHeight = layer.lineHeight;
                div.style.letterSpacing = layer.letterSpacing + 'px';

                if (layer.textWrap) {
                    div.style.width = (layer.width * scale) + 'px';
                    div.style.whiteSpace = 'pre-wrap';
                } else {
                    div.style.width = 'auto';
                    div.style.whiteSpace = 'nowrap';
                    // If not wrapping, we should still center it correctly if requested
                    div.style.transform = layer.textAlign === 'center' ? 'translateX(-50%)' : (layer.textAlign === 'right' ? 'translateX(-100%)' : 'none');
                }

                // Styles
                let fontWeight = layer.styles.bold ? 'bold' : 'normal';
                let fontStyle = layer.styles.italic ? 'italic' : 'normal';
                let textDecoration = [];
                if (layer.styles.underline) textDecoration.push('underline');
                if (layer.styles.strike) textDecoration.push('line-through');

                div.style.fontWeight = fontWeight;
                div.style.fontStyle = fontStyle;
                div.style.textDecoration = textDecoration.join(' ') || 'none';

                // Color
                if (layer.colorType === 'gradient') {
                    div.style.background = `linear-gradient(${layer.textGradAngle}deg, ${layer.textGradColor1}, ${layer.textGradColor2})`;
                    div.style.webkitBackgroundClip = 'text';
                    div.style.webkitTextFillColor = 'transparent';
                    div.style.backgroundClip = 'text';
                } else {
                    div.style.color = layer.color;
                }

                // Shadows & 3D
                let textShadows = [];
                if (layer.hasShadow) {
                    textShadows.push(`${layer.shadowX}px ${layer.shadowY}px ${layer.shadowBlur}px ${layer.shadowColor}`);
                }
                
                if (layer.is3D) {
                    const depth = layer.depth3D || 5;
                    const color = layer.shadowColor || '#ccc';
                    for (let i = 1; i <= depth; i++) {
                        textShadows.push(`${i}px ${i}px 0px ${color}`);
                    }
                    textShadows.push(`${depth + 1}px ${depth + 1}px 10px rgba(0,0,0,0.3)`);
                }
                
                div.style.textShadow = textShadows.join(', ') || 'none';

                // Background
                if (layer.hasBg && layer.bgOpacity > 0) {
                    const opacity = layer.bgOpacity / 100;
                    const r = parseInt(layer.bgColor.slice(1, 3), 16);
                    const g = parseInt(layer.bgColor.slice(3, 5), 16);
                    const b = parseInt(layer.bgColor.slice(5, 7), 16);
                    div.style.backgroundColor = `rgba(${r},${g},${b},${opacity})`;
                    div.style.borderRadius = '8px';
                    div.style.padding = '8px 14px';
                } else {
                    div.style.backgroundColor = 'transparent';
                    div.style.padding = '0';
                }

                // Create inner elements if new
                if (isNew) {
                    const textSpan = document.createElement('span');
                    textSpan.className = 'text-element-content';
                    div.appendChild(textSpan);

                    const handle = document.createElement('div');
                    handle.className = 'resize-handle';
                    div.appendChild(handle);



                    div.onclick = (e) => {
                        e.stopPropagation();
                        selectLayer(layer.id);
                    };
                    
                    container.appendChild(div);
                    makeDraggable(div, layer);
                }

                // Update text content
                const textSpan = div.querySelector('.text-element-content');
                if (textSpan) textSpan.textContent = layer.content;


            } else if (layer.type === 'image') {
                div.className = 'canvas-image' + (state.selectedLayerId === layer.id ? ' selected' : '');
                div.style.left = (layer.x * scale - layer.width * scale / 2) + 'px';
                div.style.top = (layer.y * scale - layer.height * scale / 2) + 'px';
                div.style.width = (layer.width * scale) + 'px';
                div.style.height = (layer.height * scale) + 'px';
                div.style.backgroundImage = `url(${layer.src})`;
                div.style.backgroundSize = 'cover';
                div.style.backgroundPosition = 'center';
                div.style.borderRadius = '8px';

                if (isNew) {
                    const handle = document.createElement('div');
                    handle.className = 'resize-handle';
                    div.appendChild(handle);

                    div.onclick = (e) => {
                        e.stopPropagation();
                        selectLayer(layer.id);
                    };
                    
                    container.appendChild(div);
                    makeDraggable(div, layer);
                }
            }
        }

        // ==================== DRAGGABLE ====================
        function makeDraggable(element, layer) {
            let startX, startY, startLayerX, startLayerY, startFontSize, startWidth, startHeight;
            let isDragging = false;
            let isResizing = false;

            element.addEventListener('mousedown', (e) => {
                const scale = state.displayWidth / state.canvasWidth;
                isResizing = e.target.classList.contains('resize-handle');
                isDragging = !isResizing;
                
                startX = e.clientX;
                startY = e.clientY;
                startLayerX = layer.x;
                startLayerY = layer.y;
                startFontSize = layer.fontSize;
                startWidth = layer.width;
                startHeight = layer.height;

                if (isDragging) element.style.cursor = 'grabbing';

                const onMouseMove = (ev) => {
                    const dx = (ev.clientX - startX) / scale;
                    const dy = (ev.clientY - startY) / scale;
                    
                    if (isDragging) {
                        layer.x = startLayerX + dx;
                        layer.y = startLayerY + dy;
                    } else if (isResizing) {
                        if (layer.type === 'text') {
                            layer.fontSize = Math.max(8, Math.min(500, Math.round(startFontSize + dx * 0.5)));
                            const sizeInput = document.getElementById('textSize');
                            if (sizeInput) {
                                sizeInput.value = layer.fontSize;
                                document.getElementById('textSizeVal').textContent = layer.fontSize + 'px';
                            }
                        } else {
                            const factor = 1 + (dx / (startWidth * scale));
                            layer.width = Math.max(20, startWidth * factor);
                            layer.height = Math.max(20, startHeight * factor);
                        }
                    }
                    renderLayerOnCanvas(layer);
                };

                const onMouseUp = () => {
                    document.removeEventListener('mousemove', onMouseMove);
                    document.removeEventListener('mouseup', onMouseUp);
                    element.style.cursor = 'move';
                    isDragging = false;
                    isResizing = false;
                };

                document.addEventListener('mousemove', onMouseMove);
                document.addEventListener('mouseup', onMouseUp);
                e.preventDefault();
            });

            // Touch support
            element.addEventListener('touchstart', (e) => {
                const scale = state.displayWidth / state.canvasWidth;
                isResizing = e.target.classList.contains('resize-handle');
                isDragging = !isResizing;

                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
                startLayerX = layer.x;
                startLayerY = layer.y;
                startFontSize = layer.fontSize;
                startWidth = layer.width;
                startHeight = layer.height;
                e.preventDefault();
            });

            document.addEventListener('touchmove', (e) => {
                if (!isDragging && !isResizing) return;
                const scale = state.displayWidth / state.canvasWidth;
                const dx = (e.touches[0].clientX - startX) / scale;
                const dy = (e.touches[0].clientY - startY) / scale;

                if (isDragging) {
                    layer.x = startLayerX + dx;
                    layer.y = startLayerY + dy;
                } else if (isResizing) {
                    if (layer.type === 'text') {
                        layer.fontSize = Math.max(8, Math.min(500, Math.round(startFontSize + dx * 0.5)));
                    } else {
                        const factor = 1 + (dx / (startWidth * scale));
                        layer.width = Math.max(20, startWidth * factor);
                        layer.height = Math.max(20, startHeight * factor);
                    }
                }
                renderLayerOnCanvas(layer);
            });

            document.addEventListener('touchend', () => {
                isDragging = false;
                isResizing = false;
            });
        }

        // ==================== LAYER MANAGEMENT ====================
        function selectLayer(id) {
            state.selectedLayerId = id;
            const layer = state.layers.find(l => l.id === id);

            // Deselect all canvas elements
            document.querySelectorAll('.canvas-text, .canvas-image').forEach(el => el.classList.remove('selected'));

            // Select the canvas element
            const el = document.getElementById('layer-' + id);
            if (el) el.classList.add('selected');

            // Update UI to show layer properties
            if (layer && layer.type === 'text') {
                document.getElementById('textContent').value = layer.content;
                document.getElementById('fontFamily').value = layer.fontFamily;
                document.getElementById('textSize').value = layer.fontSize;
                document.getElementById('textSizeVal').textContent = layer.fontSize + 'px';
                document.getElementById('textColor').value = layer.color;
                document.getElementById('textColorHex').value = layer.color;
                document.getElementById('textBgColor').value = layer.bgColor;
                document.getElementById('textBgOpacity').value = layer.bgOpacity;
                document.getElementById('textBgOpacityVal').textContent = layer.bgOpacity + '%';
                
                const hasBg = layer.hasBg !== undefined ? layer.hasBg : (layer.bgOpacity > 0);
                document.getElementById('textBgToggle').checked = hasBg;
                toggleTextBg(hasBg);
                
                document.getElementById('lineHeight').value = layer.lineHeight;
                document.getElementById('lineHeightVal').textContent = layer.lineHeight.toFixed(1);
                document.getElementById('letterSpacing').value = layer.letterSpacing;
                document.getElementById('letterSpacingVal').textContent = layer.letterSpacing + 'px';

                // Shadow & 3D UI Sync
                document.getElementById('textShadowToggle').checked = !!layer.hasShadow;
                document.getElementById('shadowX').value = layer.shadowX || 0;
                document.getElementById('shadowY').value = layer.shadowY || 0;
                document.getElementById('shadowBlur').value = layer.shadowBlur || 0;
                document.getElementById('shadowColor').value = layer.shadowColor || '#000000';
                document.getElementById('shadowControls').style.display = layer.hasShadow ? 'block' : 'none';
                
                document.getElementById('text3DToggle').checked = !!layer.is3D;
                document.getElementById('text3DDepth').value = layer.depth3D || 5;
                document.getElementById('depthControl').style.display = layer.is3D ? 'block' : 'none';

                document.getElementById('textWrapToggle').checked = layer.textWrap !== undefined ? layer.textWrap : true;

                // Update style buttons
                document.getElementById('boldBtn').classList.toggle('active', layer.styles.bold);
                document.getElementById('italicBtn').classList.toggle('active', layer.styles.italic);
                document.getElementById('underlineBtn').classList.toggle('active', layer.styles.underline);
                document.getElementById('strikeBtn').classList.toggle('active', layer.styles.strike);

                // Update align buttons
                document.querySelectorAll('.align-btn').forEach(b => b.classList.remove('active'));
                const alignBtn = document.getElementById('align' + layer.textAlign.charAt(0).toUpperCase() + layer.textAlign.slice(1));
                if (alignBtn) alignBtn.classList.add('active');

                // Switch to text tab
                switchTab(document.querySelector('.tab-btn[data-tab="text"]'));
            }

            renderLayers();
        }

        function selectLayerInUI(id) {
            document.querySelectorAll('.layer-item').forEach(item => item.classList.remove('active'));
            const item = document.getElementById('layer-item-' + id);
            if (item) item.classList.add('active');
        }

        let draggedLayerIndex = null;

        function handleLayerDragStart(e, index) {
            draggedLayerIndex = index;
            e.dataTransfer.effectAllowed = 'move';
            setTimeout(() => e.target.classList.add('dragging'), 0);
        }

        function handleLayerDragOver(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            const target = e.target.closest('.layer-item');
            if (target && !target.classList.contains('dragging')) {
                target.classList.add('drag-over');
            }
        }

        function handleLayerDragLeave(e) {
            const target = e.target.closest('.layer-item');
            if (target) {
                target.classList.remove('drag-over');
            }
        }

        function handleLayerDrop(e, targetIndex) {
            e.preventDefault();
            const target = e.target.closest('.layer-item');
            if (target) target.classList.remove('drag-over');
            
            if (draggedLayerIndex === null || draggedLayerIndex === targetIndex) return;

            const sortedLayers = [...state.layers].sort((a, b) => b.zIndex - a.zIndex);
            const [draggedLayer] = sortedLayers.splice(draggedLayerIndex, 1);
            sortedLayers.splice(targetIndex, 0, draggedLayer);
            
            const maxZ = sortedLayers.length;
            sortedLayers.forEach((layer, idx) => {
                layer.zIndex = maxZ - idx;
                const canvasEl = document.getElementById('layer-' + layer.id);
                if (canvasEl) {
                    canvasEl.style.zIndex = layer.zIndex;
                }
            });

            renderLayers();
            updateCanvasDisplay();
            draggedLayerIndex = null;
        }

        function handleLayerDragEnd(e) {
            e.target.classList.remove('dragging');
            document.querySelectorAll('.layer-item').forEach(item => item.classList.remove('drag-over'));
            draggedLayerIndex = null;
        }

        function renderLayers() {
            const container = document.getElementById('layersList');
            container.innerHTML = '';

            // Sort by zIndex (render order)
            const sortedLayers = [...state.layers].sort((a, b) => b.zIndex - a.zIndex);

            document.getElementById('layerCount').textContent = state.layers.length + ' layers';

            sortedLayers.forEach((layer, index) => {
                const div = document.createElement('div');
                div.id = 'layer-item-' + layer.id;
                div.className = 'layer-item' + (state.selectedLayerId === layer.id ? ' active' : '');
                div.onclick = () => selectLayer(layer.id);
                div.draggable = true;
                div.ondragstart = (e) => handleLayerDragStart(e, index);
                div.ondragover = handleLayerDragOver;
                div.ondragleave = handleLayerDragLeave;
                div.ondrop = (e) => handleLayerDrop(e, index);
                div.ondragend = handleLayerDragEnd;

                const icon = layer.type === 'text' ? 'fa-font' : 'fa-image';
                const name = layer.type === 'text' ? (layer.content || 'Text').substring(0, 20) : 'Image';

                div.innerHTML = `
                    <div class="layer-icon"><i class="fas ${icon}"></i></div>
                    <div class="layer-info">
                        <div class="layer-name">${name}${layer.type === 'image' ? '' : ''}</div>
                        <div class="layer-type">${layer.type === 'text' ? 'Text Layer' : 'Image Layer'}</div>
                    </div>
                    <div class="layer-actions">
                        <button class="layer-action-btn" onclick="event.stopPropagation(); moveLayerUp(${layer.id})" title="Move Up">
                            <i class="fas fa-arrow-up"></i>
                        </button>
                        <button class="layer-action-btn" onclick="event.stopPropagation(); moveLayerDown(${layer.id})" title="Move Down">
                            <i class="fas fa-arrow-down"></i>
                        </button>
                        <button class="layer-action-btn delete" onclick="event.stopPropagation(); deleteLayer(${layer.id})" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                    <button class="layer-visibility" onclick="event.stopPropagation(); toggleLayerVisibility(${layer.id})" title="Toggle Visibility">
                        <i class="fas ${layer.visible ? 'fa-eye' : 'fa-eye-slash'}"></i>
                    </button>
                `;

                container.appendChild(div);
            });
        }

        function moveLayerUp(id) {
            const layer = state.layers.find(l => l.id === id);
            if (!layer) return;
            layer.zIndex++;
            renderLayers();
            updateCanvasDisplay();
            showNotification('Layer moved up', 'success');
        }

        function moveLayerDown(id) {
            const layer = state.layers.find(l => l.id === id);
            if (!layer) return;
            layer.zIndex = Math.max(1, layer.zIndex - 1);
            renderLayers();
            updateCanvasDisplay();
            showNotification('Layer moved down', 'success');
        }

        function deleteLayer(id) {
            state.layers = state.layers.filter(l => l.id !== id);
            const el = document.getElementById('layer-' + id);
            if (el) el.remove();
            if (state.selectedLayerId === id) {
                state.selectedLayerId = null;
            }
            renderLayers();
            showNotification('Layer deleted', 'error');
        }

        function toggleLayerVisibility(id) {
            const layer = state.layers.find(l => l.id === id);
            if (!layer) return;
            layer.visible = !layer.visible;
            const el = document.getElementById('layer-' + id);
            if (el) {
                if (layer.visible) {
                    renderLayerOnCanvas(layer);
                } else {
                    el.remove();
                }
            }
            renderLayers();
        }

        // ==================== LAYER IMAGE UPLOAD ====================
        function handleLayerImageUpload(input) {
            if (input.files && input.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    addImageLayer(e.target.result);
                };
                reader.readAsDataURL(input.files[0]);
            }
            input.value = '';
        }

        // ==================== UPDATE LAYER POSITIONS ====================
        function updateLayerPositions() {
            const scale = state.displayWidth / state.canvasWidth;
            state.layers.forEach(layer => {
                renderLayerOnCanvas(layer);
            });
        }

        // ==================== ZOOM ====================
        function zoomIn() {
            state.zoom = Math.min(3, state.zoom + 0.1);
            updateCanvasDisplay();
        }

        function zoomOut() {
            state.zoom = Math.max(0.1, state.zoom - 0.1);
            updateCanvasDisplay();
        }

        function resetZoom() {
            state.zoom = 1;
            updateCanvasDisplay();
        }

        function fitToScreen() {
            const maxDisplayWidth = Math.min(700, window.innerWidth - 420);
            const maxDisplayHeight = window.innerHeight - 180;
            const scaleX = maxDisplayWidth / state.canvasWidth;
            const scaleY = maxDisplayHeight / state.canvasHeight;
            state.zoom = Math.min(scaleX, scaleY, 1);
            updateCanvasDisplay();
        }

        // ==================== EXPORT ====================
        function showExportModal() {
            document.getElementById('exportModal').classList.add('active');
        }

        function closeExportModal() {
            document.getElementById('exportModal').classList.remove('active');
        }

        async function exportAs(format) {
            const canvas = document.createElement('canvas');
            canvas.width = state.canvasWidth;
            canvas.height = state.canvasHeight;
            const ctx = canvas.getContext('2d');

            // Draw background
            if (state.bgType === 'color') {
                if (state.bgColorType === 'solid') {
                    ctx.fillStyle = state.bgColor;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                } else {
                    const grad = ctx.createLinearGradient(
                        0, 0,
                        canvas.width * Math.cos(state.gradientAngle * Math.PI / 180),
                        canvas.height * Math.sin(state.gradientAngle * Math.PI / 180)
                    );
                    grad.addColorStop(0, state.gradientColor1);
                    grad.addColorStop(1, state.gradientColor2);
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                }
            } else if (state.bgType === 'image' && state.bgImage) {
                await new Promise(resolve => {
                    const img = new Image();
                    img.onload = () => {
                        const filters = state.bgImageFilters;
                        ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) blur(${filters.blur}px) opacity(${filters.opacity}%) sepia(${filters.sepia}%) saturate(${filters.saturation}%)`;
                        
                        const drawWidth = canvas.width * (filters.size / 100);
                        const drawHeight = canvas.height * (filters.size / 100);
                        const x = (canvas.width - drawWidth) * (filters.posX / 100);
                        const y = (canvas.height - drawHeight) * (filters.posY / 100);
                        
                        ctx.drawImage(img, x, y, drawWidth, drawHeight);
                        ctx.filter = 'none';
                        resolve();
                    };
                    img.onerror = resolve;
                    img.src = state.bgImage;
                });
            }

            // Draw layers
            await drawLayersToCanvas(ctx, canvas);
            downloadCanvas(canvas, format);
        }

        async function drawLayersToCanvas(ctx, canvas) {
            const sortedLayers = [...state.layers].filter(l => l.visible).sort((a, b) => a.zIndex - b.zIndex);

            for (const layer of sortedLayers) {
                if (layer.type === 'text') {
                    let fontWeight = layer.styles.bold ? 'bold' : 'normal';
                    let fontStyle = layer.styles.italic ? 'italic' : 'normal';
                    ctx.font = `${fontStyle} ${fontWeight} ${layer.fontSize}px ${layer.fontFamily}`;
                    ctx.textAlign = layer.textAlign;
                    ctx.textBaseline = 'middle';
                    
                    // Background
                    if (layer.hasBg && layer.bgOpacity > 0) {
                        const opacity = layer.bgOpacity / 100;
                        const metrics = ctx.measureText(layer.content);
                        const r = parseInt(layer.bgColor.slice(1, 3), 16);
                        const g = parseInt(layer.bgColor.slice(3, 5), 16);
                        const b = parseInt(layer.bgColor.slice(5, 7), 16);
                        ctx.fillStyle = `rgba(${r},${g},${b},${opacity})`;
                        const padding = 14;
                        const textWidth = metrics.width;
                        const textHeight = layer.fontSize * (layer.lineHeight || 1.2);
                        ctx.beginPath();
                        ctx.roundRect(layer.x - textWidth/2 - padding, layer.y - textHeight/2 - padding/2, textWidth + padding*2, textHeight + padding, 8);
                        ctx.fill();
                    }

                    // Text color
                    if (layer.colorType === 'gradient') {
                        const grad = ctx.createLinearGradient(layer.x - 100, layer.y, layer.x + 100, layer.y);
                        grad.addColorStop(0, layer.textGradColor1);
                        grad.addColorStop(1, layer.textGradColor2);
                        ctx.fillStyle = grad;
                    } else {
                        ctx.fillStyle = layer.color;
                    }

                    ctx.fillText(layer.content, layer.x, layer.y);

                    // Underline and strike
                    if (layer.styles.underline || layer.styles.strike) {
                        const metrics = ctx.measureText(layer.content);
                        const textWidth = metrics.width;
                        const startX = layer.x - textWidth/2;
                        const endX = layer.x + textWidth/2;

                        ctx.strokeStyle = layer.colorType === 'gradient' ? layer.textGradColor1 : layer.color;
                        ctx.lineWidth = layer.fontSize * 0.08;

                        if (layer.styles.underline) {
                            ctx.beginPath();
                            ctx.moveTo(startX, layer.y + layer.fontSize * 0.35);
                            ctx.lineTo(endX, layer.y + layer.fontSize * 0.35);
                            ctx.stroke();
                        }

                        if (layer.styles.strike) {
                            ctx.beginPath();
                            ctx.moveTo(startX, layer.y);
                            ctx.lineTo(endX, layer.y);
                            ctx.stroke();
                        }
                    }
                } else if (layer.type === 'image') {
                    await new Promise(resolve => {
                        const img = new Image();
                        img.onload = () => {
                            ctx.drawImage(img, layer.x - layer.width/2, layer.y - layer.height/2, layer.width, layer.height);
                            resolve();
                        };
                        img.onerror = resolve;
                        img.src = layer.src;
                    });
                }
            }
        }

        function downloadCanvas(canvas, format) {
            const link = document.createElement('a');
            const mimeType = format === 'jpg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';
            link.download = `social-post-${state.platform}-${state.ratio}.${format}`;
            link.href = canvas.toDataURL(mimeType, 0.95);
            link.click();
            closeExportModal();
            showNotification('Design exported successfully!', 'success');
        }

        // ==================== RESET ====================
        function resetCanvas() {
            if (confirm('Are you sure you want to reset the canvas? All changes will be lost.')) {
                state.layers = [];
                state.selectedLayerId = null;
                state.bgColor = '#1A1A2E';
                state.bgType = 'color';
                state.bgColorType = 'solid';
                state.bgImage = null;

                document.getElementById('canvasContent').innerHTML = '';
                document.getElementById('canvasBg').innerHTML = '';
                document.getElementById('bgColor').value = '#1A1A2E';
                document.getElementById('bgColorHex').value = '#1A1A2E';
                document.getElementById('bgImagePreview').style.display = 'none';

                updateCanvasBg();
                renderLayers();

                showNotification('Canvas reset!', 'success');
            }
        }

        // ==================== UNDO ====================
        function undoAction() {
            if (state.layers.length > 0) {
                const lastLayer = state.layers.pop();
                const el = document.getElementById('layer-' + lastLayer.id);
                if (el) el.remove();
                renderLayers();
                showNotification('Undo successful', 'success');
            }
        }

        // ==================== NOTIFICATIONS ====================
        function showNotification(message, type) {
            const notif = document.createElement('div');
            notif.className = 'notification ' + type;
            notif.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> ${message}`;
            document.body.appendChild(notif);

            setTimeout(() => {
                notif.style.opacity = '0';
                notif.style.transform = 'translateX(100%)';
                notif.style.transition = 'all 0.3s ease';
                setTimeout(() => notif.remove(), 300);
            }, 2500);
        }

        // ==================== CANVAS CLICK TO DESELECT ====================
        document.getElementById('canvasArea').addEventListener('click', (e) => {
            if (e.target.id === 'canvasArea' || e.target.classList.contains('canvas')) {
                state.selectedLayerId = null;
                document.querySelectorAll('.canvas-text, .canvas-image').forEach(el => el.classList.remove('selected'));
                renderLayers();
            }
        });

        // ==================== KEYBOARD SHORTCUTS ====================
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Delete' && state.selectedLayerId) {
                deleteLayer(state.selectedLayerId);
            }
            if (e.ctrlKey && e.key === 'z') {
                e.preventDefault();
                undoAction();
            }
            if (e.key === 'Escape') {
                closeExportModal();
            }
        });

        // ==================== WINDOW RESIZE ====================
        window.addEventListener('resize', () => {
            updateCanvasDisplay();
        });

        // ==================== INITIALIZE ====================
        init();