/* ========================================
   js/apps/photos.js - 照片查看器应用
   ======================================== */

const PhotosApp = {
  photos: [
    {
      id: 'photo_beach',
      icon: '🏖️',
      title: '海滩上的小男孩',
      date: '1998年5月20日',
      meta: '拍摄设备：佳能EOS\n分辨率：1024x768\nGPS：S市海滨乐园\n\n照片描述：\n一个小男孩站在海滩上，笑着。\n海风吹乱了他的头发。\n他穿着蓝色的T恤和短裤。\n背后是灰蓝色的海。\n\n拍照的人（林俊生）的影子隐约可见。',
    },
    {
      id: 'photo_carousel',
      icon: '🎠',
      title: '游乐园旋转木马',
      date: '日期不明',
      meta: '拍摄设备：未知\n分辨率：800x600\nGPS：未知\n\n照片描述：\n一个小男孩坐在旋转木马上。\n他在笑，笑得很开心。\n周围是彩色的灯光。\n照片有些模糊，可能是在运动中拍摄的。\n\n背面手写：安安5岁。',
    },
    {
      id: 'photo_family',
      icon: '👨‍👩‍👦',
      title: '一家三口合照',
      date: '约2001年',
      meta: '拍摄设备：胶片相机（已扫描）\n分辨率：1200x900\nGPS：S市林家公馆花园\n\n照片描述：\n一家三口的合影。\n父亲（林俊生）站在左边，穿着西装。\n母亲站在右边，面部被人为划掉，无法辨认。\n中间是一个大约3岁的小男孩（安安）。\n\n备注：母亲的面部被划掉——\n可能是离婚后故意损毁。',
    },
    {
      id: 'photo_birthday',
      icon: '🎂',
      title: '安安3岁生日',
      date: '2001年5月20日',
      meta: '拍摄设备：柯达胶片\n分辨率：1024x768\n\n照片描述：\n一个小男孩坐在蛋糕前。\n蛋糕上插着3根蜡烛。\n他在闭眼许愿。\n\n背后有一双大人的手，正在帮他吹蜡烛。\n那是父亲的手。',
    },
  ],

  render(container, params) {
    container.innerHTML = `
      <div class="photos-app">
        <div class="photos-sidebar">
          <div class="photos-sidebar-item active" onclick="PhotosApp.showGrid()">
            📷 所有照片
          </div>
          <div class="photos-sidebar-item" onclick="PhotosApp.showGrid()">
            📁 最近添加
          </div>
        </div>
        <div class="photos-main" id="photosMain">
          ${this.renderGrid()}
        </div>
      </div>
    `;
  },

  renderGrid() {
    return this.photos.map(photo => `
      <div class="photo-thumb" onclick="PhotosApp.viewPhoto('${photo.id}')">
        ${photo.icon}
        <div class="photo-date">${photo.date}</div>
      </div>
    `).join('');
  },

  showGrid() {
    const main = document.getElementById('photosMain');
    if (main) main.innerHTML = this.renderGrid();
  },

  viewPhoto(photoId) {
    const photo = this.photos.find(p => p.id === photoId);
    if (!photo) return;

    const main = document.getElementById('photosMain');
    if (!main) return;

    main.innerHTML = `
      <div class="photos-viewer">
        <div class="photo-large">${photo.icon}</div>
        <div class="photo-meta">
          <strong>${photo.title}</strong><br>
          ${photo.meta}
        </div>
        <button onclick="PhotosApp.showGrid()" style="margin-top:16px; padding:6px 16px; background:rgba(255,255,255,0.1); color:#ddd; border:1px solid rgba(255,255,255,0.2); border-radius:4px; cursor:pointer;">← 返回</button>
      </div>
    `;

    App.readFile('photo_' + photoId);
  },
};
