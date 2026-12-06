System.register("chunks:///_virtual/ArenaView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './InkLandscape.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Graphics, view, Node, UITransform, Color, Component, paintSky, paintSun, mountainRange, pavilion, waterside, bamboo, ricePaper, shape, lampblack;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Graphics = module.Graphics;
      view = module.view;
      Node = module.Node;
      UITransform = module.UITransform;
      Color = module.Color;
      Component = module.Component;
    }, function (module) {
      paintSky = module.paintSky;
      paintSun = module.paintSun;
      mountainRange = module.mountainRange;
      pavilion = module.pavilion;
      waterside = module.waterside;
      bamboo = module.bamboo;
      ricePaper = module.ricePaper;
      shape = module.shape;
      lampblack = module.lampblack;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "bb853gqtCFCnIjyx4nqg/vx", "ArenaView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        requireComponent = _decorator.requireComponent,
        menu = _decorator.menu;
      var ArenaView = exports('ArenaView', (_dec = ccclass('ArenaView'), _dec2 = requireComponent(Graphics), _dec3 = menu('StickDuel/ArenaView'), _dec4 = property({
        tooltip: '改变种子会重新编排本关山形与水纹'
      }), _dec5 = property({
        tooltip: '远山、中景、近竹的视差倍率'
      }), _dec(_class = _dec2(_class = _dec3(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ArenaView, _Component);
        function ArenaView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "groundY", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "leftBound", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rightBound", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "landscapeSeed", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "parallaxAmount", _descriptor5, _assertThisInitialized(_this));
          _this.player = null;
          _this.layers = [];
          _this.width = 0;
          _this.height = 0;
          _this.lastX = NaN;
          _this.depths = [.08, .23, .46];
          _this.draftPage = -1;
          return _this;
        }
        var _proto = ArenaView.prototype;
        _proto.start = function start() {
          this.redraw();
        };
        _proto.redraw = function redraw() {
          var _this$node$parent$get, _this$node$parent;
          var size = view.getVisibleSize();
          this.width = size.width;
          this.height = size.height;
          this.player = (_this$node$parent$get = (_this$node$parent = this.node.parent) == null ? void 0 : _this$node$parent.getChildByName('Player')) != null ? _this$node$parent$get : null;
          if (!this.layers.length) {
            for (var _i = 0, _arr = ['远山', '水岸', '近竹', '战场边缘']; _i < _arr.length; _i++) {
              var name = _arr[_i];
              var n = new Node(name);
              n.layer = this.node.layer;
              this.node.addChild(n);
              n.addComponent(UITransform);
              n.addComponent(Graphics);
              this.layers.push(n);
            }
          }
          var span = this.width / 2 + Math.max(Math.abs(this.leftBound), Math.abs(this.rightBound)) * Math.abs(this.parallaxAmount) * .46 + 180;
          var sky = this.getComponent(Graphics);
          sky.clear();
          paintSky(sky, span, this.height * .7 + 4, this.landscapeSeed);
          paintSun(sky, Math.min(300, this.width * .24), this.groundY + 390, 37);
          var _this$layers$map = this.layers.map(function (n) {
              return n.getComponent(Graphics);
            }),
            far = _this$layers$map[0],
            mid = _this$layers$map[1],
            near = _this$layers$map[2],
            ground = _this$layers$map[3];
          for (var _i2 = 0, _arr2 = [far, mid, near, ground]; _i2 < _arr2.length; _i2++) {
            var g = _arr2[_i2];
            g.clear();
          }
          if (this.draftPage >= 0) {
            sky.clear();
            sky.fillColor = new Color(236, 235, 230);
            sky.rect(-span, -this.height * .7, span * 2, this.height * 1.4);
            sky.fill();
            // 三层铅笔底稿各自随角色移动，纸边保留未闭合的线。
            for (var layer = 0; layer < 3; layer++) {
              var _g = [far, mid, near][layer];
              _g.strokeColor = new Color(83, 88, 91, 38 + 16 * layer);
              _g.lineWidth = 1.1 + layer * .18;
              var period = 158 - layer * 16,
                phase = this.draftPage * .82 + layer;
              for (var x = -span; x < span; x += 8) {
                var _y = this.groundY + 205 - layer * 67 + Math.sin(x / period + phase) * 35 + Math.sin(x / 58 + phase) * 12;
                if (x === -span) _g.moveTo(x, _y);else _g.lineTo(x, _y);
              }
              _g.stroke();
              for (var i = 0; i < 12; i++) {
                var _x = -span + (i + .47) * span / 6,
                  _y2 = this.groundY + 24 + Math.sin(i + phase) * 9 + layer * 47;
                _g.moveTo(_x, _y2);
                _g.lineTo(_x + 26 + i % 3 * 9, _y2 + 1);
                _g.stroke();
              }
            }
            ground.strokeColor = new Color(64, 68, 72);
            ground.lineWidth = 2;
            // 山脊留出断笔，亭子只留檐线、柱线与铅笔排线。
            var ridge = [-820, 45, -560, 66, -392, 120, -344, 111, -260, 155, -102, 75, 32, 88, 168, 62, 342, 124, 408, 106, 538, 137, 810, 54];
            far.strokeColor = new Color(82, 86, 90, 74);
            far.lineWidth = 1.4;
            for (var _i3 = 0; _i3 < ridge.length; _i3 += 2) {
              var _x2 = ridge[_i3] + this.draftPage * 23,
                _y3 = ridge[_i3 + 1] + this.groundY + 107;
              if (_i3 === 0) far.moveTo(_x2, _y3);else far.lineTo(_x2, _y3);
            }
            far.stroke();
            var px = -310 + this.draftPage * 72,
              py = this.groundY + 93;
            mid.strokeColor = new Color(74, 79, 82, 107);
            mid.lineWidth = 1.6;
            mid.moveTo(px - 55, py + 39);
            mid.lineTo(px - 28, py + 45);
            mid.lineTo(px, py + 66);
            mid.lineTo(px + 26, py + 45);
            mid.lineTo(px + 55, py + 39);
            mid.lineTo(px - 55, py + 39);
            mid.stroke();
            for (var _i4 = 0, _arr3 = [-34, -16, 16, 34]; _i4 < _arr3.length; _i4++) {
              var _x3 = _arr3[_i4];
              mid.moveTo(px + _x3, py + 39);
              mid.lineTo(px + _x3, py + 2);
              mid.stroke();
            }
            mid.moveTo(px - 48, py);
            mid.lineTo(px + 49, py);
            mid.stroke();
            for (var j = 0; j < 9; j++) {
              mid.moveTo(px - 26 + j * 6, py + 43);
              mid.lineTo(px - 21 + j * 6, py + 47);
              mid.stroke();
            }
            ground.moveTo(-span, this.groundY);
            ground.lineTo(span, this.groundY);
            ground.stroke();
            this.lastX = NaN;
            this.placeLayers();
            return;
          }
          mountainRange(far, span, this.groundY + 224, this.landscapeSeed, true);
          mountainRange(mid, span, this.groundY + 105, this.landscapeSeed + 9, false);
          pavilion(mid, -318, this.groundY + 107, .84);
          waterside(mid, span, this.groundY + 28, this.landscapeSeed);
          bamboo(near, this.leftBound - 39, this.groundY, 1.0, 1);
          bamboo(near, this.rightBound + 22, this.groundY, .76, -1);
          ground.fillColor = ricePaper;
          ground.rect(-span, -this.height / 2 - 5, span * 2, Math.max(1, this.groundY + this.height / 2 + 5));
          ground.fill();
          var y = this.groundY;
          shape(ground, lampblack, [-span, y - 1, this.leftBound, y + 1, 0, y - .6, this.rightBound, y + .7, span, y, span, y - 1.7, 0, y - 2.4, -span, y - 2.7]);
          for (var _i5 = 0, _arr4 = [this.leftBound, this.rightBound]; _i5 < _arr4.length; _i5++) {
            var _x4 = _arr4[_i5];
            shape(ground, lampblack, [_x4 - 6, y, _x4 - 4, y + 6, _x4 + 2, y + 9, _x4 + 6, y]);
          }
          this.lastX = NaN;
          this.placeLayers();
        };
        _proto.lateUpdate = function lateUpdate() {
          var size = view.getVisibleSize();
          if (size.width !== this.width || size.height !== this.height) this.redraw();else this.placeLayers();
        };
        _proto.placeLayers = function placeLayers() {
          var _this$player$position, _this$player;
          var x = Math.max(this.leftBound, Math.min(this.rightBound, (_this$player$position = (_this$player = this.player) == null ? void 0 : _this$player.position.x) != null ? _this$player$position : 0)) * this.parallaxAmount;
          if (x === this.lastX) return;
          this.lastX = x;
          for (var i = 0; i < this.depths.length; i++) this.layers[i].setPosition(-x * this.depths[i], 0, 0);
        };
        return ArenaView;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "groundY", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return -240;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "leftBound", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return -600;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "rightBound", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 600;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "landscapeSeed", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 11;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "parallaxAmount", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      })), _class2)) || _class) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CampaignDesk.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ChapterOne.ts', './Fighter.ts', './DuelHome.ts', './InkLandscape.ts', './EnemyArt.ts', './FighterView.ts'], function (exports) {
  var _extends, cclegacy, Color, UITransform, Graphics, Button, Label, attributes, weapons, blessings, weaponSkills, attach, text, brushPanel, ricePaper, paintSky, lampblack, cinnabar, drawWeapon, drawEraser, IDLE_POSE, FighterView;
  return {
    setters: [function (module) {
      _extends = module.extends;
    }, function (module) {
      cclegacy = module.cclegacy;
      Color = module.Color;
      UITransform = module.UITransform;
      Graphics = module.Graphics;
      Button = module.Button;
      Label = module.Label;
    }, function (module) {
      attributes = module.attributes;
      weapons = module.weapons;
      blessings = module.blessings;
    }, function (module) {
      weaponSkills = module.weaponSkills;
    }, function (module) {
      attach = module.attach;
      text = module.text;
    }, function (module) {
      brushPanel = module.brushPanel;
      ricePaper = module.ricePaper;
      paintSky = module.paintSky;
      lampblack = module.lampblack;
      cinnabar = module.cinnabar;
    }, function (module) {
      drawWeapon = module.drawWeapon;
      drawEraser = module.drawEraser;
    }, function (module) {
      IDLE_POSE = module.IDLE_POSE;
      FighterView = module.FighterView;
    }],
    execute: function () {
      cclegacy._RF.push({}, "bf8f3Xv8ItAz4VONlvqrXhH", "CampaignDesk", undefined);
      var muted = new Color(83, 90, 83),
        line = new Color(185, 184, 170);
      var cardPaper = new Color(235, 230, 214),
        selectedPaper = new Color(244, 222, 202);
      var skillDetails = ['踏步突刺，迅速贴近', '贴身四连刺', '长距离横扫，推开敌人', '重锤砸地，打断杂兵'];
      var CampaignDesk = exports('CampaignDesk', /*#__PURE__*/function () {
        function CampaignDesk(parent, back, begin, resume) {
          var _this = this;
          this.node = void 0;
          this.sheet = void 0;
          this.art = void 0;
          this.stats = void 0;
          this.selection = void 0;
          this.skillDetail = void 0;
          this.difficulty = void 0;
          this.resume = void 0;
          this.wepButtons = [];
          this.penButtons = [];
          this.weapon = 0;
          this.blessing = 0;
          this.node = attach(parent, '备战');
          this.node.addComponent(Graphics);
          this.sheet = attach(this.node, '草稿页');
          var g = this.sheet.addComponent(Graphics);
          brushPanel(g, 1068, 552, ricePaper);
          g.strokeColor = line;
          g.lineWidth = 1.5;
          g.moveTo(-178, -168);
          g.lineTo(-178, 168);
          g.stroke();
          g.moveTo(-487, 163);
          g.lineTo(487, 163);
          g.stroke();
          text(this.sheet, '第一章　草稿页', -484, 213, 41, lampblack);
          text(this.sheet, '任务　守住画稿，击败大橡皮', -480, -93, 18, muted);
          this.difficulty = text(this.sheet, '难度　简单', 269, 214, 22, muted);
          text(this.sheet, '墨', -462, 108, 32, lampblack);
          var portrait = attach(this.sheet, 'Player', -352, -44);
          var rn = attach(portrait, '人物');
          rn.addComponent(Graphics);
          var fv = rn.addComponent(FighterView);
          fv.setPose(_extends({}, IDLE_POSE));
          this.art = attach(portrait, '装备').addComponent(Graphics);
          text(this.sheet, '携带画具', -140, 114, 22, muted);
          var _loop = function _loop(i) {
            _this.wepButtons.push(_this.button(weapons[i].name, -72 + 157 * i, 62, 144, function () {
              _this.weapon = i;
              _this.refresh();
            }));
          };
          for (var i = 0; i < 4; i++) {
            _loop(i);
          }
          text(this.sheet, '章首借一笔', -140, -6, 22, muted);
          var _loop2 = function _loop2(_i) {
            _this.penButtons.push(_this.button(blessings[_i], -45 + 208 * _i, -57, 196, function () {
              _this.blessing = _i;
              _this.refresh();
            }));
          };
          for (var _i = 0; _i < 3; _i++) {
            _loop2(_i);
          }
          this.stats = text(this.sheet, '', -140, -130, 22, lampblack);
          this.selection = text(this.sheet, '', -480, -145, 20, lampblack);
          this.skillDetail = text(this.sheet, '', -140, -162, 18, muted);
          this.button('返回', -426, -215, 124, back);
          this.resume = this.button('续读存档', 226, -215, 152, resume);
          this.button('开始闯关', 411, -215, 174, begin, cinnabar);
          this.refresh();
        }
        var _proto = CampaignDesk.prototype;
        _proto.button = function button(name, x, y, w, fn, color) {
          if (color === void 0) {
            color = muted;
          }
          var n = attach(this.sheet, name, x, y);
          n.getComponent(UITransform).setContentSize(w, 56);
          brushPanel(n.addComponent(Graphics), w, 56, color);
          var l = text(n, name, 0, 0, name.length > 8 ? 18 : 22, ricePaper);
          l.node.getComponent(UITransform).setAnchorPoint(.5, .5);
          n.addComponent(Button).transition = Button.Transition.SCALE;
          n.on(Button.EventType.CLICK, fn);
          return n;
        };
        _proto.open = function open(b, cleared) {
          this.resume.active = !!b;
          this.difficulty.string = cleared ? '简单　已通关' : '难度　简单';
          if (b) this.resume.getComponentInChildren(Label).string = '续第 ' + (b.stage + 1) + ' 关';
          if (b) {
            this.weapon = b.weapon;
            this.blessing = b.blessing;
          }
          this.refresh();
        };
        _proto.refresh = function refresh() {
          var _loop3 = function _loop3() {
            var _arr$_i = _arr[_i2],
              buttons = _arr$_i[0],
              id = _arr$_i[1];
            buttons.forEach(function (n, i) {
              var g = n.getComponent(Graphics);
              var w = n.getComponent(UITransform).contentSize.width;
              var selected = i === id;
              g.clear();
              g.fillColor = selected ? selectedPaper : cardPaper;
              g.roundRect(-w / 2, -28, w, 56, 9);
              g.fill();
              g.strokeColor = selected ? cinnabar : line;
              g.lineWidth = selected ? 2.5 : 1.25;
              g.roundRect(-w / 2 + 1, -27, w - 2, 54, 8);
              g.stroke();
              n.getComponentInChildren(Label).color = selected ? cinnabar : lampblack;
            });
          };
          for (var _i2 = 0, _arr = [[this.wepButtons, this.weapon], [this.penButtons, this.blessing]]; _i2 < _arr.length; _i2++) {
            _loop3();
          }
          var a = attributes(this.weapon, this.blessing);
          var skill = weaponSkills[this.weapon];
          this.stats.string = '生命 ' + a.hp + '　攻击 ' + a.attack + '　' + skill.name + ' ' + (skill.cooldown * a.cooldown).toFixed(1) + ' 秒';
          this.selection.string = weapons[this.weapon].name + '　·　' + weapons[this.weapon].style;
          this.skillDetail.string = skillDetails[this.weapon];
          this.art.clear();
          drawWeapon(this.art, this.weapon, 26, 120, false);
        };
        _proto.layout = function layout(w, h) {
          var s = Math.min(w / 1150, h / 630);
          this.sheet.setScale(s, s, 1);
          var g = this.node.getComponent(Graphics);
          g.clear();
          paintSky(g, w * .78 + 4, h * .7 + 4, 13);
        };
        return CampaignDesk;
      }());
      var OpeningStrip = exports('OpeningStrip', function OpeningStrip(parent, go) {
        var _this2 = this;
        this.node = void 0;
        this.node = attach(parent, '开篇');
        var g = this.node.addComponent(Graphics);
        brushPanel(g, 1050, 460, ricePaper);
        text(this.node, '第一章　草稿页', -475, 166, 38, lampblack);
        var captions = ['画师搁下了笔。', '草稿在一点点褪色。', '最后一滴墨醒了。', '他拾起笔，迎向擦痕。'];
        captions.forEach(function (s, i) {
          var cell = attach(_this2.node, '画格' + i, -364 + i * 243, -21);
          var cg = cell.addComponent(Graphics);
          cg.strokeColor = line;
          cg.lineWidth = 2;
          cg.rect(-109, -65, 218, 174);
          cg.stroke();
          var sketch = attach(cell, i === 2 ? 'Player' : '插图', -28, -48);
          sketch.setScale(.73, .73, 1);
          var ink = sketch.addComponent(Graphics);
          if (i === 1) drawEraser(ink, IDLE_POSE, false, false, true);else if (i === 2) {
            var hero = attach(sketch, '墨');
            hero.addComponent(Graphics);
            hero.addComponent(FighterView).redraw();
          } else drawWeapon(ink, i === 0 ? 2 : 0, -23, 80, i === 3);
          text(cell, s, -106, -91, 16, muted);
        });
        var n = attach(this.node, '进入第一关', 348, -166);
        n.getComponent(UITransform).setContentSize(235, 54);
        brushPanel(n.addComponent(Graphics), 235, 54, cinnabar);
        text(n, '进入第一关　›', -83, 0, 24, ricePaper);
        n.addComponent(Button);
        n.on(Button.EventType.CLICK, go);
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ChapterOne.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _extends, cclegacy, sys;
  return {
    setters: [function (module) {
      _extends = module.extends;
    }, function (module) {
      cclegacy = module.cclegacy;
      sys = module.sys;
    }],
    execute: function () {
      exports({
        attributes: attributes,
        hasClearedDraft: hasClearedDraft,
        markDraftCleared: markDraftCleared,
        readBookmark: readBookmark,
        saveBookmark: saveBookmark
      });
      cclegacy._RF.push({}, "7b03dC43+hIPqYwP5ehEmkt", "ChapterOne", undefined);
      var weapons = exports('weapons', [{
        name: '笔锋剑',
        damage: 12,
        reach: 42,
        tempo: 1,
        style: '均衡'
      }, {
        name: '双针圆规',
        damage: 9,
        reach: 26,
        tempo: 0.70,
        style: '快攻'
      }, {
        name: '长杆毛笔',
        damage: 14,
        reach: 86,
        tempo: 1.22,
        style: '长击'
      }, {
        name: '石印重锤',
        damage: 20,
        reach: 32,
        tempo: 1.55,
        style: '重击'
      }]);
      var blessings = exports('blessings', ['壮墨 · 生命 +30', '锋墨 · 攻击 +20%', '迅墨 · 冷却 -20%']);
      var FIRST_CHAPTER_ENEMY_LIMIT = exports('FIRST_CHAPTER_ENEMY_LIMIT', 3);
      var BOSS_MIN_HEALTH = exports('BOSS_MIN_HEALTH', 0.5);
      function attributes(weapon, blessing) {
        return {
          hp: blessing === 0 ? 130 : 100,
          attack: Math.round(weapons[weapon].damage * (blessing === 1 ? 1.2 : 1)),
          cooldown: blessing === 2 ? 0.8 : 1
        };
      }
      var pages = exports('pages', [{
        name: '起笔',
        lesson: '靠近橡皮兵，连续点按攻击打出三连击',
        soldierHp: 60,
        damage: 8,
        moveRate: 1.04,
        attackRate: 1.04,
        waves: [['soldier'], ['soldier'], ['soldier'], ['soldier']]
      }, {
        name: '擦痕',
        lesson: '用武器技打断橡皮兵，或闪到背后反击',
        soldierHp: 75,
        damage: 10,
        moveRate: 1.12,
        attackRate: 1.10,
        waves: [['soldier'], ['soldier'], ['soldier'], ['soldier'], ['soldier']]
      }, {
        name: '箭稿',
        lesson: '留意两侧。看见红色瞄线，跳过铅笔箭',
        soldierHp: 88,
        damage: 12,
        moveRate: 1.20,
        attackRate: 1.17,
        waves: [['soldier', 'archer'], ['archer', 'soldier'], ['soldier', 'archer']]
      }, {
        name: '洇墨',
        lesson: '命中积攒墨量，墨环蓄满后可以击退近身敌人',
        soldierHp: 103,
        damage: 14,
        moveRate: 1.28,
        attackRate: 1.24,
        waves: [['soldier', 'archer'], ['archer', 'soldier'], ['soldier', 'archer', 'soldier']]
      }, {
        name: '守页',
        lesson: '突破守卫，大橡皮会挥击和冲锋',
        soldierHp: 115,
        damage: 16,
        moveRate: 1.36,
        attackRate: 1.32,
        waves: [['soldier', 'archer'], ['soldier', 'archer'], ['archer', 'soldier', 'soldier'], ['boss']]
      }]);
      var saveKey = 'stickduel.draft.easy.v1';
      function hasClearedDraft() {
        try {
          return sys.localStorage.getItem(saveKey + '.cleared') === '1';
        } catch (_unused) {
          return false;
        }
      }
      function markDraftCleared() {
        try {
          sys.localStorage.setItem(saveKey + '.cleared', '1');
        } catch (_unused2) {/* Session UI still shows victory. */}
      }
      function readBookmark() {
        try {
          var b = JSON.parse(sys.localStorage.getItem(saveKey) || 'null');
          if (b && [0, 2, 4].indexOf(b.stage) >= 0 && Number.isInteger(b.weapon) && weapons[b.weapon] && Number.isInteger(b.blessing) && blessings[b.blessing] && Number.isInteger(b.hp) && b.hp > 0 && b.hp <= attributes(b.weapon, b.blessing).hp) {
            var charge = Number.isFinite(b.ultimateCharge) ? Math.min(100, Math.max(0, b.ultimateCharge)) : 0;
            return _extends({}, b, {
              ultimateCharge: charge
            });
          }
        } catch (_unused3) {/* Storage can be unavailable on first launch. */}
        return null;
      }
      function saveBookmark(b) {
        try {
          if (b) sys.localStorage.setItem(saveKey, JSON.stringify(b));else sys.localStorage.removeItem(saveKey);
        } catch (_unused4) {/* The current session keeps its checkpoint in memory. */}
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CombatSystem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ChapterOne.ts', './DuelConstants.ts', './Fighter.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, EventTarget, Node, UITransform, Graphics, Color, AudioSource, resources, AudioClip, Component, weapons, FIXED_DT, MAX_CATCH_UP_STEPS, ARENA_RIGHT, INK_CENTER_Y, INK_HEIGHT_RATIO, INK_DAMAGE, ATTACK_KNOCKBACK, ARENA_LEFT, FIGHTER_HALF_WIDTH, ENEMY_APPROACH_SPEED, ENEMY_STRIKE_DISTANCE, Fighter, AttackPhase, FighterState;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      EventTarget = module.EventTarget;
      Node = module.Node;
      UITransform = module.UITransform;
      Graphics = module.Graphics;
      Color = module.Color;
      AudioSource = module.AudioSource;
      resources = module.resources;
      AudioClip = module.AudioClip;
      Component = module.Component;
    }, function (module) {
      weapons = module.weapons;
    }, function (module) {
      FIXED_DT = module.FIXED_DT;
      MAX_CATCH_UP_STEPS = module.MAX_CATCH_UP_STEPS;
      ARENA_RIGHT = module.ARENA_RIGHT;
      INK_CENTER_Y = module.INK_CENTER_Y;
      INK_HEIGHT_RATIO = module.INK_HEIGHT_RATIO;
      INK_DAMAGE = module.INK_DAMAGE;
      ATTACK_KNOCKBACK = module.ATTACK_KNOCKBACK;
      ARENA_LEFT = module.ARENA_LEFT;
      FIGHTER_HALF_WIDTH = module.FIGHTER_HALF_WIDTH;
      ENEMY_APPROACH_SPEED = module.ENEMY_APPROACH_SPEED;
      ENEMY_STRIKE_DISTANCE = module.ENEMY_STRIKE_DISTANCE;
    }, function (module) {
      Fighter = module.Fighter;
      AttackPhase = module.AttackPhase;
      FighterState = module.FighterState;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "753caC4TcZKUIoZNhNKcISk", "CombatSystem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var HIT_STOP_TICKS = 3;

      /** 战斗事件的全局广播口，第四步 B 的血条与胜负判定会订阅它 */
      var CombatEvents = exports('CombatEvents', new EventTarget());
      /** 参数：受击者、攻击者、本次实际扣除的生命值。 */
      var EVT_DAMAGED = exports('EVT_DAMAGED', 'fighter-damaged');

      /** 世界坐标下的轴对齐矩形（左下角 + 宽高），忽略节点的缩放 */

      /**
       * 按 UITransform 的尺寸、锚点和世界坐标算出一个 AABB。
       * 不调用 getBoundingBoxToWorld()，因为它依赖节点被激活；这里纯读数据，更稳。
       */
      function rectOf(node) {
        if (!node) {
          return null;
        }
        var ui = node.getComponent(UITransform);
        if (!ui) {
          return null;
        }
        var wp = node.worldPosition;
        var w = ui.contentSize.width;
        var h = ui.contentSize.height;
        var left = wp.x - w * ui.anchorX;
        var bottom = wp.y - h * ui.anchorY;
        return {
          left: left,
          right: left + w,
          bottom: bottom,
          top: bottom + h
        };
      }

      /** 把矩形按竖直中轴镜像（角色朝左时，作者朝右的判定框要翻到左边） */
      function mirrorX(rect, centerX) {
        return {
          left: 2 * centerX - rect.right,
          right: 2 * centerX - rect.left,
          bottom: rect.bottom,
          top: rect.top
        };
      }
      function overlaps(a, b) {
        return a.left < b.right && a.right > b.left && a.bottom < b.top && a.top > b.bottom;
      }
      function clamp(v, min, max) {
        return v < min ? min : v > max ? max : v;
      }

      /**
       * 战斗中枢：推进两个角色的攻击计时，并在“有效段”做 AABB 判定。
       * 挂在 World 上；Player / Enemy 通过属性槽指定，留空则按名字自动查找。
       */
      var CombatSystem = exports('CombatSystem', (_dec = ccclass('CombatSystem'), _dec2 = property({
        type: Node,
        tooltip: '玩家节点，留空自动找子节点 Player'
      }), _dec3 = property({
        type: Node,
        tooltip: '敌人节点，留空自动找子节点 Enemy'
      }), _dec4 = property({
        tooltip: '命中时在 Console 打印伤害与剩余 HP，方便验证；上线前可关掉'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(CombatSystem, _Component);
        function CombatSystem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "player", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "enemy", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "debugLog", _descriptor3, _assertThisInitialized(_this));
          _this.fighters = [];
          _this.enemies = [];
          _this.turnOwner = null;
          _this.previousOwner = null;
          _this.turnDelay = 0;
          _this.encounterId = 0;
          _this.arrowOwner = null;
          _this.bossActions = 0;
          _this.accumulator = 0;
          _this.stopTicks = 0;
          _this.impactAudio = void 0;
          _this.heavyClip = null;
          _this.swingClip = null;
          _this.impactClip = null;
          _this.arrow = void 0;
          _this.arrowDir = 1;
          _this.arrowSerial = -1;
          _this.lastShot = -1;
          return _this;
        }
        var _proto = CombatSystem.prototype;
        /** 由关卡管理器在每波重置并激活敌人后调用。 */
        _proto.setEnemies = function setEnemies(enemies) {
          this.enemies = Array.from(enemies);
          var playerNode = this.player || this.node.getChildByName('Player');
          var fighter = playerNode == null ? void 0 : playerNode.getComponent(Fighter);
          this.fighters = fighter ? [fighter].concat(this.enemies) : [];
          this.turnOwner = this.previousOwner = null;
          this.turnDelay = 0.45;
          this.bossActions = 0;
          this.encounterId++;
        };
        _proto.clearEncounter = function clearEncounter() {
          this.stopTicks = 0;
          this.accumulator = 0;
          this.lastShot = this.arrowSerial = -1;
          this.arrowOwner = this.turnOwner = this.previousOwner = null;
          this.turnDelay = 0;
          this.encounterId++;
          if (this.arrow) this.arrow.active = false;
        };
        _proto.start = function start() {
          var _this2 = this,
            _this$player,
            _this$enemy;
          this.arrow = new Node('铅笔箭');
          this.arrow.layer = this.node.layer;
          this.node.addChild(this.arrow);
          this.arrow.addComponent(UITransform);
          var g = this.arrow.addComponent(Graphics);
          g.strokeColor = new Color(78, 75, 70);
          g.lineWidth = 4;
          g.moveTo(-28, 0);
          g.lineTo(0, 0);
          g.stroke();
          g.fillColor = new Color(55, 59, 63);
          g.moveTo(-5, 4);
          g.lineTo(4, 0);
          g.lineTo(-5, -4);
          g.close();
          g.fill();
          this.arrow.active = false;
          this.impactAudio = this.getComponent(AudioSource) || this.node.addComponent(AudioSource);
          resources.load('ink-heavy', AudioClip, function (err, c) {
            if (!err && _this2.isValid) _this2.heavyClip = c;
          });
          resources.load('ink-swing', AudioClip, function (err, c) {
            if (!err && _this2.isValid) _this2.swingClip = c;
          });
          resources.load('duel-impact', AudioClip, function (err, clip) {
            if (!err && _this2.isValid) _this2.impactClip = clip;
          });
          if (!this.player) {
            this.player = this.node.getChildByName('Player');
          }
          if (!this.enemy) {
            this.enemy = this.node.getChildByName('Enemy');
          }
          var playerFighter = (_this$player = this.player) == null ? void 0 : _this$player.getComponent(Fighter);
          var enemyFighter = (_this$enemy = this.enemy) == null ? void 0 : _this$enemy.getComponent(Fighter);
          if (!playerFighter) {
            console.error('[CombatSystem] 缺少 Player 或 Fighter 组件');
            return;
          }
          if (!this.enemies.length && enemyFighter) this.enemies = [enemyFighter];
          this.fighters = [playerFighter].concat(this.enemies);
        };
        _proto.update = function update(dt) {
          if (this.fighters.length < 2 || !this.enabledInHierarchy) {
            return;
          }
          this.accumulator += Math.min(dt, 0.1);
          var steps = 0;
          while (this.accumulator >= FIXED_DT && steps < MAX_CATCH_UP_STEPS) {
            this.accumulator -= FIXED_DT;
            steps++;
            this.tick(FIXED_DT);
            if (!this.enabledInHierarchy) break;
          }
          if (steps >= MAX_CATCH_UP_STEPS) {
            this.accumulator = 0;
          }
        };
        _proto.tick = function tick(dt) {
          var _this3 = this;
          var player = this.fighters[0];
          if (!player || !player.isAlive) return;
          var encounter = this.encounterId;
          var alive = this.enemies.filter(function (e) {
            return e.isAlive && e.node.activeInHierarchy;
          });
          if (this.stopTicks > 0) {
            this.stopTicks--;
            return;
          }
          for (var _i = 0, _arr = [player].concat(alive); _i < _arr.length; _i++) {
            var fighter = _arr[_i];
            fighter.hitFlash = Math.max(0, fighter.hitFlash - dt);
            if (!fighter.isControllerDriven) fighter.hitstun = Math.max(0, fighter.hitstun - dt);
            var winding = fighter.attackPhase === AttackPhase.Windup;
            fighter.advanceAttack(dt);
            if (fighter.isPlayer && winding && fighter.isHitboxActive && this.swingClip) this.impactAudio.playOneShot(this.swingClip, 0.28);
          }
          if (this.turnOwner && (!this.turnOwner.isAlive || this.turnOwner.attackPhase === AttackPhase.None) && !this.arrow.active) {
            this.previousOwner = this.turnOwner;
            this.turnOwner = null;
            this.turnDelay = 0.30;
          }
          this.turnDelay = Math.max(0, this.turnDelay - dt);
          // 没有人持有出手权时，按上一位之后的顺序轮换；不占用出手权的敌人仍可以靠近。
          var candidate = null;
          if (!this.turnOwner && this.turnDelay <= 0 && alive.length) {
            var start = Math.max(0, this.enemies.indexOf(this.previousOwner) + 1);
            var approaching = null;
            var _loop = function _loop() {
                var e = _this3.enemies[(start + n) % _this3.enemies.length];
                if (!e.isAlive || !e.node.activeInHierarchy || e.hitstun > 0) return 0; // continue
                var ex = e.node.position.x,
                  px = player.node.position.x;
                var blocked = _this3.enemies.some(function (other) {
                  return other !== e && other.isAlive && other.node.activeInHierarchy && (other.node.position.x - px) * (ex - px) > 0 && Math.abs(other.node.position.x - px) < Math.abs(ex - px) - 10;
                });
                if (blocked && e.enemyKind !== 'archer') return 0; // continue
                var gap = Math.abs(ex - px);
                var range = e.enemyKind === 'archer' ? 395 : e.enemyKind === 'boss' ? 325 : ENEMY_STRIKE_DISTANCE;
                if (gap <= range) {
                  candidate = e;
                  return 1; // break
                }

                if (!approaching) approaching = e;
              },
              _ret;
            for (var n = 0; n < this.enemies.length; n++) {
              _ret = _loop();
              if (_ret === 0) continue;
              if (_ret === 1) break;
            }
            if (!candidate) candidate = approaching;
          }
          for (var _iterator = _createForOfIteratorHelperLoose(alive), _step; !(_step = _iterator()).done;) {
            var enemy = _step.value;
            var before = enemy.attackPhase;
            this.stepOpponent(enemy, player, dt, enemy === candidate);
            if (before === AttackPhase.None && enemy.attackPhase !== AttackPhase.None) {
              this.turnOwner = enemy;
              this.lastShot = -1;
              if (enemy.enemyKind === 'boss') this.bossActions++;
            }
          }
          var owner = this.turnOwner;
          if (owner && owner.enemyKind === 'archer' && owner.isHitboxActive && this.lastShot !== owner.attackSerial) {
            this.lastShot = this.arrowSerial = owner.attackSerial;
            this.arrowOwner = owner;
            this.arrowDir = owner.facing;
            this.arrow.active = true;
            this.arrow.setScale(this.arrowDir, 1, 1);
            this.arrow.setPosition(owner.node.position.x + 54 * this.arrowDir, owner.node.position.y + 100);
          }
          if (this.arrow.active) {
            var p = this.arrow.position;
            this.arrow.setPosition(p.x + this.arrowDir * 395 * dt, p.y);
            if (Math.abs(this.arrow.position.x) > ARENA_RIGHT + 40) this.arrow.active = false;
          }
          // 玩家一次攻击可命中多个敌人；箭矢只伤害玩家，敌人之间不互伤。
          if (player.isHitboxActive) {
            for (var _iterator2 = _createForOfIteratorHelperLoose(alive), _step2; !(_step2 = _iterator2()).done;) {
              var defender = _step2.value;
              this.hit(player, defender, false);
              if (encounter !== this.encounterId || !this.enabledInHierarchy || !player.isAlive) return;
            }
          }
          for (var _iterator3 = _createForOfIteratorHelperLoose(alive), _step3; !(_step3 = _iterator3()).done;) {
            var attacker = _step3.value;
            if (attacker.enemyKind !== 'archer' && attacker.isHitboxActive) {
              this.hit(attacker, player, false);
              if (encounter !== this.encounterId || !this.enabledInHierarchy || !player.isAlive) return;
            }
          }
          if (this.arrow.active && this.arrowOwner) this.hit(this.arrowOwner, player, true);
        };
        _proto.hit = function hit(attacker, defender, arrow) {
          var _this$heavyClip;
          if (!defender.isAlive) return;
          var hurt = rectOf(defender.node.getChildByName('Hurtbox'));
          if (!hurt) return;
          var origin = attacker.node.worldPosition;
          var skill = attacker.isPlayer ? attacker.activeSkill : null;
          var impactX, impactY;
          if (attacker.castingInk) {
            var cy = origin.y + INK_CENTER_Y;
            impactX = clamp(origin.x, hurt.left, hurt.right);
            impactY = clamp(cy, hurt.bottom, hurt.top);
            if (Math.hypot(impactX - origin.x, (impactY - cy) / INK_HEIGHT_RATIO) > attacker.inkRadius) return;
          } else if (arrow) {
            var p = this.arrow.worldPosition;
            if (!overlaps({
              left: p.x - 6,
              right: p.x + 6,
              bottom: p.y - 3,
              top: p.y + 3
            }, hurt)) return;
            impactX = p.x;
            impactY = p.y;
          } else {
            var box;
            if (skill) {
              box = {
                left: origin.x - skill.back,
                right: origin.x + skill.front,
                bottom: origin.y + skill.bottom,
                top: origin.y + skill.top
              };
              if (attacker.facing < 0) box = mirrorX(box, origin.x);
            } else {
              var _weapons$attacker$wea, _weapons$attacker$wea2;
              var hit = rectOf(attacker.node.getChildByName('Hitbox'));
              if (!hit) return;
              box = attacker.facing < 0 ? mirrorX(hit, origin.x) : hit;
              var reach = attacker.isPlayer ? (_weapons$attacker$wea = (_weapons$attacker$wea2 = weapons[attacker.weapon]) == null ? void 0 : _weapons$attacker$wea2.reach) != null ? _weapons$attacker$wea : 0 : attacker.enemyKind === 'boss' ? 54 : 0;
              if (attacker.facing > 0) box.right += reach;else box.left -= reach;
              if (attacker.enemyKind === 'boss') box.top += 60;
              if (attacker.plungeStrike) box.bottom -= 52;
            }
            if (!overlaps(box, hurt)) return;
            impactX = (Math.max(box.left, hurt.left) + Math.min(box.right, hurt.right)) / 2;
            impactY = (Math.max(box.bottom, hurt.bottom) + Math.min(box.top, hurt.top)) / 2;
          }
          var finisher = attacker.isPlayer && !skill && attacker.comboStage === 3;
          var critical = attacker.isPlayer && !attacker.castingInk && !skill && (attacker.rushStrike || attacker.plungeStrike);
          var damage = attacker.castingInk ? INK_DAMAGE : skill ? Math.round(attacker.power * skill.damageScale) : Math.round(attacker.power * (finisher ? 1.7 : 1) * (critical ? 2 : 1));
          var previousHp = defender.hp;
          if (!defender.takeDamage(damage, attacker, arrow ? this.arrowSerial : attacker.attackSerial)) return;
          if (skill && defender.enemyKind !== 'boss' && defender.isAlive) defender.hitstun = Math.max(defender.hitstun, skill.stun);
          defender.criticalImpact = critical;
          if (arrow) this.arrow.active = false;
          defender.impactX = impactX - defender.node.worldPosition.x;
          defender.impactY = impactY - defender.node.worldPosition.y;
          this.stopTicks = critical ? 6 : finisher ? 5 : HIT_STOP_TICKS;
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.fighters), _step4; !(_step4 = _iterator4()).done;) {
            var fighter = _step4.value;
            if (fighter.isControllerDriven) fighter.movementStopTicks = this.stopTicks;
          }
          var clip = skill || critical || finisher || attacker.castingInk || attacker.weapon === 3 ? (_this$heavyClip = this.heavyClip) != null ? _this$heavyClip : this.impactClip : this.impactClip;
          if (clip) this.impactAudio.playOneShot(clip, 0.55);
          var force = ATTACK_KNOCKBACK * (skill ? skill.knockback : attacker.castingInk ? 2.2 : critical ? 2 : finisher ? 1.8 : 1);
          this.applyKnockback(attacker, defender, defender.enemyKind === 'boss' ? force * .2 : force);
          if (this.debugLog) console.log("[CombatSystem] " + attacker.node.name + " \u547D\u4E2D " + defender.node.name + "\uFF0C\u4F24\u5BB3 " + damage + "\uFF0C\u5269\u4F59 HP " + defender.hp);
          CombatEvents.emit(EVT_DAMAGED, defender, attacker, previousHp - defender.hp);
        };
        _proto.stepOpponent = function stepOpponent(enemy, target, dt, mayAttack) {
          enemy.vx = 0;
          if (enemy.hitstun > 0) {
            enemy.state = FighterState.Hit;
            return;
          }
          // 锁定出招时的朝向和位置，直到收招完成，玩家可以后撤或绕到身后。
          if (enemy.attackPhase !== AttackPhase.None) {
            if (enemy.charging && enemy.isHitboxActive) {
              var _p = enemy.node.position;
              enemy.node.setPosition(clamp(_p.x + enemy.facing * 650 * enemy.moveRate * dt, ARENA_LEFT + 32, ARENA_RIGHT - 32), _p.y);
            }
            enemy.state = FighterState.Attack;
            return;
          }
          var p = enemy.node.position;
          var gap = target.node.position.x - p.x;
          if (Math.abs(gap) > 0.001) enemy.facing = Math.sign(gap);
          var archer = enemy.enemyKind === 'archer',
            boss = enemy.enemyKind === 'boss';
          var charge = boss && (this.bossActions % 2 === 1 || this.bossActions % 3 === 0 && enemy.hp <= enemy.maxHp / 2);
          if (archer && Math.abs(gap) < 160 && Math.abs(p.x - enemy.facing * 8) < ARENA_RIGHT - 30) {
            var desired = clamp(p.x - enemy.facing * 105 * enemy.moveRate * dt, ARENA_LEFT + FIGHTER_HALF_WIDTH, ARENA_RIGHT - FIGHTER_HALF_WIDTH);
            var blocked = this.enemies.some(function (other) {
              return other !== enemy && other.isAlive && other.node.activeInHierarchy && Math.abs(desired - other.node.position.x) < 72 && Math.abs(p.x - other.node.position.x) > Math.abs(desired - other.node.position.x);
            });
            if (!blocked && Math.abs(desired - p.x) > 0.001) {
              enemy.vx = (desired - p.x) / dt;
              enemy.node.setPosition(desired, p.y);
              enemy.state = FighterState.Move;
              return;
            }
          }
          var range = archer ? 395 : charge ? 325 : boss ? 122 : ENEMY_STRIKE_DISTANCE;
          var remaining = Math.abs(gap) - range;
          if (remaining <= 0.001) {
            if (!mayAttack || archer && this.arrow.active) return;
            enemy.charging = charge;
            enemy.startAttack();
            enemy.state = FighterState.Attack;
            return;
          }
          var dx = enemy.facing * Math.min(remaining, ENEMY_APPROACH_SPEED * enemy.moveRate * dt);
          var nextX = clamp(p.x + dx, ARENA_LEFT + FIGHTER_HALF_WIDTH, ARENA_RIGHT - FIGHTER_HALF_WIDTH);
          // 同侧队友保留间距，避免堆成一个无法辨认的角色。
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.enemies), _step5; !(_step5 = _iterator5()).done;) {
            var other = _step5.value;
            if (other === enemy || !other.isAlive || !other.node.activeInHierarchy) continue;
            var ox = other.node.position.x;
            if ((p.x - target.node.position.x) * (ox - target.node.position.x) > 0 && Math.abs(nextX - ox) < 72 && Math.abs(p.x - ox) >= Math.abs(nextX - ox)) nextX = p.x;
          }
          var previousX = p.x;
          enemy.node.setPosition(nextX, p.y, p.z);
          enemy.vx = (nextX - previousX) / dt;
          enemy.state = FighterState.Move;
        }

        /**
         * 击退：玩家由控制器积分速度，所以只给 vx；
         * 敌人的地面移动由战斗时钟驱动，击退时直接移动，并限制在场地内。
         */;
        _proto.applyKnockback = function applyKnockback(attacker, defender, force) {
          var dir = Math.sign(defender.node.position.x - attacker.node.position.x) || attacker.facing;
          if (defender.isControllerDriven) {
            defender.vx = dir * force;
            return;
          }
          var p = defender.node.position;
          var nx = clamp(p.x + dir * (force * 0.05), ARENA_LEFT + FIGHTER_HALF_WIDTH, ARENA_RIGHT - FIGHTER_HALF_WIDTH);
          defender.node.setPosition(nx, p.y, p.z);
        };
        return CombatSystem;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "player", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "enemy", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "debugLog", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/DuelConstants.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c6d82ySgT9C1Z5Ue143LJfg", "DuelConstants", undefined);
      // assets/scripts/core/DuelConstants.ts
      // 所有跨文件共享的数值集中在这里：以后调手感只改这个文件。
      //
      // ⚠️ 坐标约定：Cocos 的 y 轴向上为正，“向下”是负数。
      //   位置：GROUND_Y = -240 在屏幕中心下方。
      //   速度：向上 = 正 vy，向下 = 负 vy；重力是“向下的加速度”，代码里用减法施加。

      /** 设计分辨率（项目设置里填的值，这里仅用于文档与将来的 UI 换算） */
      var DESIGN_WIDTH = exports('DESIGN_WIDTH', 1280);
      var DESIGN_HEIGHT = exports('DESIGN_HEIGHT', 720);

      /** 竞技场几何：世界原点 = 屏幕中心，1 单位 = 1 像素 */
      var GROUND_Y = exports('GROUND_Y', -240);
      var ARENA_LEFT = exports('ARENA_LEFT', -600);
      var ARENA_RIGHT = exports('ARENA_RIGHT', 600);

      /** 角色尺寸（脚底贴在 GROUND_Y 上） */
      var FIGHTER_WIDTH = exports('FIGHTER_WIDTH', 80);
      var FIGHTER_HEIGHT = exports('FIGHTER_HEIGHT', 160);
      var FIGHTER_HALF_WIDTH = exports('FIGHTER_HALF_WIDTH', FIGHTER_WIDTH / 2);

      /** 朝向：1 = 面朝右，-1 = 面朝左 */
      var FACING_RIGHT = exports('FACING_RIGHT', 1);
      var FACING_LEFT = exports('FACING_LEFT', -1);

      /** 生命 */
      var MAX_HP = exports('MAX_HP', 100);

      /** 水平移动（像素/秒）。320 表示约 0.08s 从静止加到全速 */
      var MOVE_SPEED = exports('MOVE_SPEED', 320);
      var GROUND_ACCEL = exports('GROUND_ACCEL', 4000);
      var GROUND_FRICTION = exports('GROUND_FRICTION', 5000);
      var AIR_ACCEL = exports('AIR_ACCEL', 1600);

      /** 跳跃：先定“到顶点 0.35s、高度 150px”，再由物理公式反推重力与初速 */
      var JUMP_APEX_TIME = exports('JUMP_APEX_TIME', 0.35);
      var JUMP_HEIGHT = exports('JUMP_HEIGHT', 150);

      /** 重力“大小”（正数，代码里用减法施加）。2h/t² */
      var RISE_GRAVITY = exports('RISE_GRAVITY', 2 * JUMP_HEIGHT / (JUMP_APEX_TIME * JUMP_APEX_TIME));
      var FALL_GRAVITY = exports('FALL_GRAVITY', RISE_GRAVITY * 1.8);

      /** 起跳初速（正数 = 向上）。g·t */
      var JUMP_SPEED = exports('JUMP_SPEED', RISE_GRAVITY * JUMP_APEX_TIME);

      /** 下落速度上限（正数，代码里取负） */
      var MAX_FALL_SPEED = exports('MAX_FALL_SPEED', 1200);
      var JUMP_CUT = exports('JUMP_CUT', 0.45);
      var APEX_HANG = exports('APEX_HANG', 0.5);
      var APEX_THRESHOLD = exports('APEX_THRESHOLD', JUMP_SPEED * 0.4);

      /** 容错窗口 */
      var COYOTE_TIME = exports('COYOTE_TIME', 0.1);
      var JUMP_BUFFER = exports('JUMP_BUFFER', 0.12);

      /** 固定步长：物理与输入都跑在这条时间轴上，保证帧率无关 */
      var FIXED_DT = exports('FIXED_DT', 1 / 60);
      var MAX_CATCH_UP_STEPS = exports('MAX_CATCH_UP_STEPS', 6);
      var DODGE_DURATION = exports('DODGE_DURATION', 0.30);
      var DODGE_COOLDOWN = exports('DODGE_COOLDOWN', 0.90);
      var DODGE_SPEED = exports('DODGE_SPEED', 480);

      // ============================================================ 第四步 A：轻拳
      // 三段式：起手（0.10s，无判定）→ 有效（0.08s，唯一判定窗口）→ 收招（0.16s，不能动）
      // 三段相加 0.34s，也就是从按键到能再次出拳的硬直。
      var ATTACK_WINDUP = exports('ATTACK_WINDUP', 0.1);
      var ATTACK_ACTIVE = exports('ATTACK_ACTIVE', 0.08);
      var ATTACK_RECOVERY = exports('ATTACK_RECOVERY', 0.16);

      // 练习对手在拳头可触及的范围内站定，再给玩家一段可读的预备动作。
      var ENEMY_APPROACH_SPEED = exports('ENEMY_APPROACH_SPEED', 148);
      var ENEMY_STRIKE_DISTANCE = exports('ENEMY_STRIKE_DISTANCE', 86);
      var ENEMY_WINDUP = exports('ENEMY_WINDUP', 0.60);
      var ENEMY_RECOVERY = exports('ENEMY_RECOVERY', 0.72);
      var ATTACK_DAMAGE = exports('ATTACK_DAMAGE', 10);
      var INK_DAMAGE = exports('INK_DAMAGE', 30);
      var INK_ACTIVE = exports('INK_ACTIVE', 0.30);
      var INK_RADIUS = exports('INK_RADIUS', 195);
      var INK_CENTER_Y = exports('INK_CENTER_Y', 64);
      var INK_HEIGHT_RATIO = exports('INK_HEIGHT_RATIO', 0.42);

      /** 受击僵硬：这段时间内不能移动、不能出拳 */
      var ATTACK_HITSTUN = exports('ATTACK_HITSTUN', 0.18);

      /** 击退初速（像素/秒），受击僵硬期间按 HITSTUN_DECEL 衰减 */
      var ATTACK_KNOCKBACK = exports('ATTACK_KNOCKBACK', 420);
      var HITSTUN_DECEL = exports('HITSTUN_DECEL', 3000);

      /** 受击白闪持续时长 */
      var HIT_FLASH_TIME = exports('HIT_FLASH_TIME', 0.12);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/DuelHome.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FighterView.ts', './EnemyArt.ts', './InkLandscape.ts'], function (exports) {
  var _extends, cclegacy, Node, UITransform, Label, Graphics, Color, Button, FighterView, IDLE_POSE, drawWeapon, brushFont, paintSky, paintSun, mountainRange, waterside, pavilion, shape, bamboo, lampblack, brushPanel, cinnabar, ricePaper;
  return {
    setters: [function (module) {
      _extends = module.extends;
    }, function (module) {
      cclegacy = module.cclegacy;
      Node = module.Node;
      UITransform = module.UITransform;
      Label = module.Label;
      Graphics = module.Graphics;
      Color = module.Color;
      Button = module.Button;
    }, function (module) {
      FighterView = module.FighterView;
      IDLE_POSE = module.IDLE_POSE;
    }, function (module) {
      drawWeapon = module.drawWeapon;
    }, function (module) {
      brushFont = module.brushFont;
      paintSky = module.paintSky;
      paintSun = module.paintSun;
      mountainRange = module.mountainRange;
      waterside = module.waterside;
      pavilion = module.pavilion;
      shape = module.shape;
      bamboo = module.bamboo;
      lampblack = module.lampblack;
      brushPanel = module.brushPanel;
      cinnabar = module.cinnabar;
      ricePaper = module.ricePaper;
    }],
    execute: function () {
      exports({
        attach: attach,
        text: text
      });
      cclegacy._RF.push({}, "51baef0eiNL7oFY0DixsRKp", "DuelHome", undefined);
      function attach(parent, name, x, y) {
        if (x === void 0) {
          x = 0;
        }
        if (y === void 0) {
          y = 0;
        }
        var n = new Node(name);
        n.layer = parent.layer;
        parent.addChild(n);
        n.addComponent(UITransform);
        n.setPosition(x, y);
        return n;
      }
      function text(parent, value, x, y, size, color) {
        var n = attach(parent, value, x, y);
        var label = n.addComponent(Label);
        label.string = value;
        label.fontSize = size;
        label.lineHeight = size * 1.22;
        label.fontFamily = brushFont;
        label.isBold = true;
        label.color = color;
        n.getComponent(UITransform).setAnchorPoint(0, .5);
        return label;
      }
      function portrait(parent, hero, x, y, scale) {
        var mount = attach(parent, hero ? 'Player' : 'Enemy', x, y);
        mount.setScale(scale, scale, 1);
        var n = attach(mount, 'Portrait');
        n.addComponent(Graphics);
        var figure = n.addComponent(FighterView);
        figure.facing = hero ? 1 : -1;
        figure.applyFacing();
        var pose = hero ? _extends({}, IDLE_POSE, {
          headCenter: {
            x: 6,
            y: 141
          },
          neck: {
            x: 3,
            y: 120
          },
          hip: {
            x: -3,
            y: 74
          },
          frontElbow: {
            x: 14,
            y: 96
          },
          frontHand: {
            x: 26,
            y: 77
          },
          backElbow: {
            x: -21,
            y: 99
          },
          backHand: {
            x: -10,
            y: 82
          },
          frontKnee: {
            x: 17,
            y: 40
          },
          frontFoot: {
            x: 24,
            y: 0
          },
          backKnee: {
            x: -9,
            y: 39
          },
          backFoot: {
            x: -18,
            y: 2
          }
        }) : _extends({}, IDLE_POSE, {
          headCenter: {
            x: -5,
            y: 129
          },
          neck: {
            x: -6,
            y: 109
          },
          hip: {
            x: -7,
            y: 67
          },
          frontElbow: {
            x: 17,
            y: 91
          },
          frontHand: {
            x: 25,
            y: 123
          },
          backElbow: {
            x: -14,
            y: 83
          },
          backHand: {
            x: 3,
            y: 113
          },
          frontKnee: {
            x: 24,
            y: 34
          },
          frontFoot: {
            x: 35,
            y: 0
          },
          backKnee: {
            x: -30,
            y: 34
          },
          backFoot: {
            x: -40,
            y: 0
          }
        });
        figure.setPose(pose);
        if (hero) {
          var blade = attach(mount, '笔锋剑', pose.frontHand.x, pose.frontHand.y);
          blade.setScale(1.45, 1.45, 1);
          drawWeapon(blade.addComponent(Graphics), 0, 0, 0, false, -43);
        }
      }
      function paintEntryWash(g) {
        // Successive translucent washes leave a dense centre and a feathered edge.
        for (var i = 0; i < 10; i++) {
          var w = 144 - i * 2.6,
            h = 35 - i * .85;
          g.fillColor = new Color(137, 72, 58, i === 0 ? 15 : 38);
          g.moveTo(-w + 9, h - 6);
          g.bezierCurveTo(-w * .40, h + 2, w * .60, h - 2, w - 5, h - 3);
          g.lineTo(w - 12, h * .50);
          g.lineTo(w, h * .39);
          g.lineTo(w - 8, -h * .15);
          g.lineTo(w - 2, -h * .29);
          g.lineTo(w - 14, -h + 4);
          g.bezierCurveTo(w * .24, -h + 1, -w * .38, -h - 2, -w + 5, -h + 6);
          g.lineTo(-w + 11, -h * .32);
          g.lineTo(-w, -h * .18);
          g.close();
          g.fill();
        }
      }

      /** A single composed cover. The art scales uniformly while the backdrop fills the viewport. */
      var DuelHome = exports('DuelHome', /*#__PURE__*/function () {
        function DuelHome(parent, enter) {
          this.node = void 0;
          this.backdrop = void 0;
          this.cover = void 0;
          this.node = attach(parent, 'Home');
          this.backdrop = this.node.addComponent(Graphics);
          this.cover = attach(this.node, 'Cover');
          var g = this.cover.addComponent(Graphics);
          paintSun(g, 54, 147, 57);
          mountainRange(g, 740, -143, 26, true);
          mountainRange(g, 740, -223, 14, false);
          waterside(g, 740, -272, 20);
          pavilion(g, -46, -167, .7);
          shape(g, new Color(104, 112, 96), [105, -196, 155, -177, 190, -181, 248, -183, 309, -194, 282, -207, 266, -240, 216, -260, 194, -298, 144, -321, 85, -364, -101, -364, -8, -288, 62, -246]);
          shape(g, new Color(143, 147, 128), [105, -196, 155, -177, 190, -181, 248, -183, 309, -194, 248, -193, 203, -190, 166, -188, 124, -198, 76, -222]);
          bamboo(g, 574, -318, 1.28, -1);
          text(this.cover, '火柴人', -408, 140, 46, lampblack);
          text(this.cover, '格斗', -423, 45, 101, lampblack);
          var seal = attach(this.cover, 'TitleSeal', -167, 145);
          brushPanel(seal.addComponent(Graphics), 32, 35, cinnabar);
          text(seal, '墨', -11, 0, 23, ricePaper);
          portrait(this.cover, true, 194, -182, 2.08);
          var play = attach(this.cover, 'CampaignButton', -275, -106);
          play.getComponent(UITransform).setContentSize(274, 75);
          var mark = play.addComponent(Graphics);
          paintEntryWash(mark);
          text(play, '闯关模式', -103, 1, 34, ricePaper);
          mark.lineWidth = 2;
          mark.strokeColor = ricePaper;
          mark.moveTo(74, -7);
          mark.lineTo(83, 1);
          mark.lineTo(74, 9);
          mark.stroke();
          var button = play.addComponent(Button);
          button.transition = Button.Transition.SCALE;
          button.zoomScale = .97;
          play.on(Button.EventType.CLICK, enter);
        }
        var _proto = DuelHome.prototype;
        _proto.layout = function layout(width, height) {
          var scale = Math.min(width / 1280, height / 720);
          this.cover.setScale(scale, scale, 1);
          var g = this.backdrop;
          g.clear();
          paintSky(g, width * .78 + 4, height * .7 + 4, 17);
          this.node.getComponent(UITransform).setContentSize(width, height);
        };
        return DuelHome;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/DuelUI.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PlayerController.ts', './FighterView.ts', './CombatSystem.ts', './Fighter.ts', './DuelConstants.ts', './DuelHome.ts', './ArenaView.ts', './CampaignDesk.ts', './ChapterOne.ts', './InkLandscape.ts'], function (exports) {
  var _inheritsLoose, _createForOfIteratorHelperLoose, cclegacy, _decorator, Color, macro, input, Input, instantiate, UITransform, Label, UIOpacity, Graphics, KeyCode, Button, sys, game, Game, screen, Vec3, view, ResolutionPolicy, Node, Component, PlayerController, FighterView, CombatSystem, CombatEvents, EVT_DAMAGED, Fighter, weaponSkills, FIXED_DT, GROUND_Y, ARENA_RIGHT, ARENA_LEFT, DuelHome, ArenaView, CampaignDesk, OpeningStrip, FIRST_CHAPTER_ENEMY_LIMIT, attributes, pages, markDraftCleared, saveBookmark, BOSS_MIN_HEALTH, readBookmark, hasClearedDraft, ricePaper, lampblack, cinnabar, celadon, brushPanel, brushFont;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Color = module.Color;
      macro = module.macro;
      input = module.input;
      Input = module.Input;
      instantiate = module.instantiate;
      UITransform = module.UITransform;
      Label = module.Label;
      UIOpacity = module.UIOpacity;
      Graphics = module.Graphics;
      KeyCode = module.KeyCode;
      Button = module.Button;
      sys = module.sys;
      game = module.game;
      Game = module.Game;
      screen = module.screen;
      Vec3 = module.Vec3;
      view = module.view;
      ResolutionPolicy = module.ResolutionPolicy;
      Node = module.Node;
      Component = module.Component;
    }, function (module) {
      PlayerController = module.PlayerController;
    }, function (module) {
      FighterView = module.FighterView;
    }, function (module) {
      CombatSystem = module.CombatSystem;
      CombatEvents = module.CombatEvents;
      EVT_DAMAGED = module.EVT_DAMAGED;
    }, function (module) {
      Fighter = module.Fighter;
      weaponSkills = module.weaponSkills;
    }, function (module) {
      FIXED_DT = module.FIXED_DT;
      GROUND_Y = module.GROUND_Y;
      ARENA_RIGHT = module.ARENA_RIGHT;
      ARENA_LEFT = module.ARENA_LEFT;
    }, function (module) {
      DuelHome = module.DuelHome;
    }, function (module) {
      ArenaView = module.ArenaView;
    }, function (module) {
      CampaignDesk = module.CampaignDesk;
      OpeningStrip = module.OpeningStrip;
    }, function (module) {
      FIRST_CHAPTER_ENEMY_LIMIT = module.FIRST_CHAPTER_ENEMY_LIMIT;
      attributes = module.attributes;
      pages = module.pages;
      markDraftCleared = module.markDraftCleared;
      saveBookmark = module.saveBookmark;
      BOSS_MIN_HEALTH = module.BOSS_MIN_HEALTH;
      readBookmark = module.readBookmark;
      hasClearedDraft = module.hasClearedDraft;
    }, function (module) {
      ricePaper = module.ricePaper;
      lampblack = module.lampblack;
      cinnabar = module.cinnabar;
      celadon = module.celadon;
      brushPanel = module.brushPanel;
      brushFont = module.brushFont;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "aeb63g6o3RBjpXke5BAu/eE", "DuelUI", undefined);
      var ccclass = _decorator.ccclass;
      var softInk = new Color(52, 65, 57, 226);
      var ruledPaper = new Color(224, 219, 202);
      var hudPaper = new Color(249, 246, 235, 220);
      var controlPaper = new Color(249, 246, 235, 156);
      var controlLine = new Color(47, 61, 51, 196);
      var attackInk = new Color(153, 50, 36, 222);
      var PAD_DIAMETERS = [83, 105, 77, 80, 80];
      var FLOAT_TIME = .62;
      function element(parent, name, w, h) {
        var n = new Node(name);
        n.layer = parent.layer;
        parent.addChild(n);
        n.addComponent(UITransform).setContentSize(w, h);
        return n;
      }
      function plate(n, width, height, color, radius) {
        if (radius === void 0) {
          radius = 12;
        }
        var g = n.getComponent(Graphics) || n.addComponent(Graphics);
        g.clear();
        if (radius === 0) {
          g.fillColor = color;
          g.rect(-width / 2, -height / 2, width, height);
          g.fill();
        } else brushPanel(g, width, height, color);
        return g;
      }
      function lettering(n, value, size, color) {
        var label = n.getComponent(Label) || n.addComponent(Label);
        label.string = value;
        label.fontSize = size;
        label.lineHeight = size + 8;
        label.color = color;
        label.fontFamily = brushFont;
        label.isBold = true;
        return label;
      }
      function caption(parent, value, size, color) {
        var n = element(parent, 'Caption', 1, 1);
        lettering(n, value, size, color);
        return n;
      }
      function rounded(g, w, h, color, radius) {
        g.fillColor = color;
        g.roundRect(-w / 2, -h / 2, w, h, radius);
        g.fill();
      }
      function padIcon(g, key, color) {
        var stroke = function stroke(points) {
          g.moveTo(points[0], points[1] + 11);
          for (var i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1] + 11);
          g.stroke();
        };
        g.strokeColor = color;
        g.lineWidth = key === KeyCode.KEY_J ? 3 : 2;
        if (key === KeyCode.KEY_J) {
          stroke([-12, -10, 9, 11, 12, 12, 11, 9, -8, -8]);
          stroke([-12, 0, -2, -10]);
        } else if (key === KeyCode.SPACE) {
          stroke([-10, 0, 0, 9, 10, 0]);
          stroke([0, 8, 0, -11]);
        } else if (key === KeyCode.KEY_K) {
          stroke([-10, -7, -3, 0, -10, 7]);
          stroke([0, -7, 7, 0, 0, 7]);
        } else if (key === KeyCode.KEY_L) {
          stroke([-10, -2, 0, 9, 10, -2, 0, -10, -10, -2]);
          stroke([0, 4, 0, -4]);
        } else {
          g.arc(0, 11, 9, 0.55, 5.55, false);
          g.stroke();
          g.fillColor = color;
          g.circle(0, 11, 2.4);
          g.fill();
        }
      }
      var DuelUI = exports('DuelUI', (_dec = ccclass('DuelUI'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(DuelUI, _Component);
        function DuelUI() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.mode = 'home';
          _this.home = void 0;
          _this.world = void 0;
          _this.player = void 0;
          _this.combat = void 0;
          _this.hero = void 0;
          _this.enemies = [];
          _this.activeEnemies = [];
          _this.meters = void 0;
          _this.meterValues = void 0;
          _this.damageNumbers = [];
          _this.nextNumber = 0;
          _this.controls = void 0;
          _this.pads = [];
          _this.padKeys = [];
          _this.dragId = null;
          _this.dragStart = 0;
          _this.dragStartY = 0;
          _this.dragIdleX = 0;
          _this.dragIdleY = 0;
          _this.dragMinX = 0;
          _this.dragMinY = 0;
          _this.dragPad = void 0;
          _this.dragKnob = void 0;
          _this.touchOwners = new Map();
          _this.dodgeCaption = void 0;
          _this.skillCaption = void 0;
          _this.ultimateCaption = void 0;
          _this.shownUltimateCharge = -1;
          _this.pause = void 0;
          _this.panel = void 0;
          _this.shade = void 0;
          _this.title = void 0;
          _this.action = void 0;
          _this.hints = void 0;
          _this.width = 0;
          _this.height = 0;
          _this.barWidth = 0;
          _this.desk = void 0;
          _this.strip = void 0;
          _this.pageLabel = void 0;
          _this.pageBanner = void 0;
          _this.lesson = void 0;
          _this.lessonTime = 0;
          _this.stage = 0;
          _this.wave = 0;
          _this.nextWave = 0;
          _this.bookmark = readBookmark();
          _this.cleared = hasClearedDraft();
          _this.pauseHint = '';
          _this.portraitQuery = null;
          _this.fitWebWidth = false;
          _this.onWebOrientation = function (event) {
            if (event.matches) _this.onHide();
          };
          return _this;
        }
        var _proto = DuelUI.prototype;
        _proto.onEnable = function onEnable() {
          macro.ENABLE_MULTI_TOUCH = true;
          input.on(Input.EventType.TOUCH_MOVE, this.onDrag, this);
          input.on(Input.EventType.TOUCH_START, this.onPadDown, this);
          input.on(Input.EventType.TOUCH_END, this.onPadUp, this);
          input.on(Input.EventType.TOUCH_CANCEL, this.onPadUp, this);
        };
        _proto.onDisable = function onDisable() {
          input.off(Input.EventType.TOUCH_MOVE, this.onDrag, this);
          input.off(Input.EventType.TOUCH_START, this.onPadDown, this);
          input.off(Input.EventType.TOUCH_END, this.onPadUp, this);
          input.off(Input.EventType.TOUCH_CANCEL, this.onPadUp, this);
          this.clearTouches();
        };
        _proto.start = function start() {
          var _this2 = this;
          var world = this.node.parent.getChildByName('world');
          this.world = world;
          this.player = world.getComponentInChildren(PlayerController);
          this.combat = world.getComponent(CombatSystem);
          this.hero = world.getChildByName('Player').getComponent(Fighter);
          var enemyTemplate = world.getChildByName('Enemy');
          var meterTemplate = this.node.getChildByName('EnemyHealth');
          var enemyNodes = [enemyTemplate];
          while (enemyNodes.length < FIRST_CHAPTER_ENEMY_LIMIT) enemyNodes.push(instantiate(enemyTemplate));
          this.meters = [this.node.getChildByName('PlayerHealth')];
          enemyNodes.forEach(function (enemy, i) {
            enemy.active = false;
            if (i > 0) {
              enemy.name = 'Enemy' + (i + 1);
              world.addChild(enemy);
            }
            var meter = i === 0 ? meterTemplate : instantiate(meterTemplate);
            _this2.enemies.push(enemy.getComponent(Fighter));
            meter.setParent(enemy);
            _this2.meters.push(meter);
          });
          this.meterValues = this.meters.map(function (n, i) {
            n.getComponent(UITransform).setAnchorPoint(0.5, 0.5);
            if (i === 0) {
              caption(n, '墨', 23, lampblack).name = 'Name';
            } else {
              n.getComponent(UITransform).setContentSize(76, 30);
              n.setPosition(0, 185);
            }
            return caption(n, '', 19, i === 0 ? lampblack : ricePaper).getComponent(Label);
          });
          this.controls = element(this.node, 'Controls', 1, 1);
          for (var i = 0; i < 12; i++) {
            var label = caption(world, '', 28, lampblack).getComponent(Label);
            label.node.name = '伤害飘字';
            label.enableOutline = true;
            label.outlineColor = ricePaper;
            label.outlineWidth = 2;
            this.damageNumbers.push({
              label: label,
              opacity: label.node.addComponent(UIOpacity),
              age: 0,
              x: 0,
              y: 0,
              drift: 0
            });
            label.node.active = false;
          }
          this.dragPad = element(this.controls, '移动', 144, 144);
          var ring = this.dragPad.addComponent(Graphics);
          ring.fillColor = controlPaper;
          ring.circle(0, 0, 68);
          ring.fill();
          ring.strokeColor = lampblack;
          ring.lineWidth = 3;
          ring.circle(0, 0, 69);
          ring.stroke();
          this.dragPad.addComponent(UIOpacity).opacity = 72;
          this.dragKnob = element(this.dragPad, '摇杆圆心', 52, 52);
          var knob = this.dragKnob.addComponent(Graphics);
          knob.fillColor = new Color(16, 16, 16, 255);
          knob.circle(0, 0, 26);
          knob.fill();
          this.pad('跳跃', KeyCode.SPACE);
          this.pad('攻击', KeyCode.KEY_J);
          this.dodgeCaption = this.pad('闪避', KeyCode.KEY_K);
          this.skillCaption = this.pad('武器技', KeyCode.KEY_L);
          this.ultimateCaption = this.pad('墨环', KeyCode.KEY_I);
          this.pause = element(this.node, 'Pause', 88, 56);
          rounded(this.pause.addComponent(Graphics), 82, 49, hudPaper, 12);
          caption(this.pause, 'Ⅱ  暂停', 21, lampblack);
          this.pause.addComponent(Button).transition = Button.Transition.SCALE;
          this.pause.on(Button.EventType.CLICK, function () {
            if (_this2.mode === 'fight') _this2.setMode('pause');
          });
          this.shade = element(this.node, 'Scrim', 1, 1);
          this.panel = this.node.getChildByName('ResultPanel');
          this.panel.setSiblingIndex(this.node.children.length - 1);
          var panelArt = this.panel.getComponent(Graphics) || this.panel.addComponent(Graphics);
          rounded(panelArt, 554, 328, ricePaper, 24);
          panelArt.strokeColor = ruledPaper;
          panelArt.lineWidth = 2;
          panelArt.roundRect(-264, -151, 528, 302, 18);
          panelArt.stroke();
          this.title = lettering(this.panel.getChildByName('ResultLabel'), '', 48, lampblack);
          this.title.node.setPosition(0, 94);
          var hint = sys.isMobile ? '左右拖动移动　连点跳跃可二段跳' : 'A/D 移动　空格 跳跃　J 攻击　K 闪避　L 武器技　I 墨环';
          this.pauseHint = hint;
          this.hints = caption(this.panel, hint, 19, lampblack);
          this.hints.setPosition(0, 40);
          var restart = this.panel.getChildByName('RestartButton');
          restart.getComponent(Button).transition = Button.Transition.NONE;
          plate(restart, 240, 68, cinnabar);
          restart.setPosition(0, -29);
          this.action = lettering(restart.getChildByName('RestartLabel'), '', 27, ricePaper);
          restart.on(Button.EventType.CLICK, this.onAction, this);
          var back = element(this.panel, 'BackToHome', 240, 56);
          back.setPosition(0, -110);
          rounded(back.addComponent(Graphics), 228, 49, ruledPaper, 13);
          caption(back, '返回主页', 22, lampblack);
          back.addComponent(Button).transition = Button.Transition.SCALE;
          back.on(Button.EventType.CLICK, function () {
            return _this2.setMode('home');
          });
          this.pageBanner = element(this.node, '关卡进度', 282, 46);
          rounded(this.pageBanner.addComponent(Graphics), 282, 42, hudPaper, 13);
          this.pageLabel = caption(this.pageBanner, '', 23, lampblack).getComponent(Label);
          this.lesson = caption(this.node, '', 22, softInk).getComponent(Label);
          this.desk = new CampaignDesk(this.node, function () {
            return _this2.setMode('home');
          }, function () {
            if (_this2.mode === 'desk') _this2.setMode('story');
          }, function () {
            if (_this2.mode === 'desk' && _this2.bookmark) _this2.restore();
          });
          this.strip = new OpeningStrip(this.node, function () {
            if (_this2.mode !== 'story') return;
            var _this2$desk = _this2.desk,
              weapon = _this2$desk.weapon,
              blessing = _this2$desk.blessing;
            _this2.checkpoint({
              stage: 0,
              hp: attributes(weapon, blessing).hp,
              weapon: weapon,
              blessing: blessing
            });
            _this2.restore();
          });
          this.home = new DuelHome(this.node, function () {
            if (_this2.mode === 'home') _this2.setMode('desk');
          });
          CombatEvents.on(EVT_DAMAGED, this.onDamage, this);
          game.on(Game.EVENT_HIDE, this.onHide, this);
          if (sys.isBrowser && typeof window.matchMedia === 'function') {
            this.portraitQuery = window.matchMedia('(orientation: portrait)');
            if (this.portraitQuery.addEventListener) this.portraitQuery.addEventListener('change', this.onWebOrientation);else this.portraitQuery.addListener(this.onWebOrientation);
            screen.on('window-resize', this.adaptWebViewport, this);
            screen.on('orientation-change', this.adaptWebViewport, this);
            this.adaptWebViewport();
          }
          this.layout();
          this.setMode('home');
        };
        _proto.pad = function pad(name, key) {
          var diameter = PAD_DIAMETERS[this.pads.length];
          var n = element(this.controls, name, diameter, diameter);
          var face = element(n, 'Face', diameter, diameter);
          face.addComponent(Graphics);
          var label = caption(face, name, key === KeyCode.KEY_J ? 23 : 18, lampblack).getComponent(Label);
          label.node.setPosition(0, -16);
          this.pads.push(n);
          this.padKeys.push(key);
          this.drawPad(this.pads.length - 1);
          return label;
        };
        _proto.drawPad = function drawPad(index, charge) {
          if (charge === void 0) {
            charge = 0;
          }
          var key = this.padKeys[index];
          var face = this.pads[index].getChildByName('Face');
          var g = face.getComponent(Graphics);
          var attack = key === KeyCode.KEY_J;
          var ultimate = key === KeyCode.KEY_I;
          var ready = ultimate && charge >= 100;
          var r = PAD_DIAMETERS[index] / 2 - 3;
          var fg = attack || ready ? ricePaper : lampblack;
          g.clear();
          g.fillColor = attack || ready ? attackInk : controlPaper;
          g.circle(0, 0, r);
          g.fill();
          g.strokeColor = attack || ready ? cinnabar : controlLine;
          g.lineWidth = attack ? 2.5 : 1.8;
          g.circle(0, 0, r - .75);
          g.stroke();
          if (ultimate && charge > 0 && !ready) {
            g.strokeColor = cinnabar;
            g.lineWidth = 4;
            g.arc(0, 0, r - 1, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * charge / 100, false);
            g.stroke();
          }
          face.getComponentInChildren(Label).color = fg;
          padIcon(g, key, fg);
        };
        _proto.onPadDown = function onPadDown(event) {
          var id = event.getID();
          if (this.mode !== 'fight' || id == null || this.touchOwners.has(id)) return;
          var point = event.getLocation();
          // 功能键与暂停优先，避免在窄屏上把按键触摸误判成摇杆。
          if (this.pause.getComponent(UITransform).hitTest(point, event.windowId)) return;
          var pad = this.pads.findIndex(function (n) {
            return n.getComponent(UITransform).hitTest(point, event.windowId);
          });
          if (pad >= 0) {
            this.touchOwners.set(id, pad);
            this.player.setTouchKey(this.padKeys[pad], true);
            this.pads[pad].getChildByName('Face').setScale(.93, .93, 1);
            return;
          }
          if (this.dragId !== null) return;
          var p = this.dragPoint(event);
          // 左半屏下部为触控区，保留上方血条和提示的空间。
          if (p.x >= 0 || p.x < -this.width / 2 || p.y < -this.height / 2 || p.y > this.height * .20) return;
          this.dragId = id;
          this.dragStart = p.x;
          this.dragStartY = p.y;
          this.dragKnob.setPosition(0, 0);
          this.dragPad.getComponent(UIOpacity).opacity = 210;
          this.placeDragPad(p.x, p.y);
        };
        _proto.dragPoint = function dragPoint(event) {
          var p = event.getUILocation();
          return this.controls.getComponent(UITransform).convertToNodeSpaceAR(new Vec3(p.x, p.y, 0));
        };
        _proto.placeDragPad = function placeDragPad(x, y) {
          this.dragPad.setPosition(Math.max(this.dragMinX, Math.min(this.width * .08, x)), Math.max(this.dragMinY, Math.min(this.height / 2 - 72, y)));
        };
        _proto.onDrag = function onDrag(event) {
          if (this.dragId === null || event.getID() !== this.dragId) return;
          var p = this.dragPoint(event);
          // 超出水平活动范围时移动底座；输入始终相对于真实触点，边缘也不会突然走动。
          var offset = p.x - this.dragStart;
          if (offset > 50) this.dragStart = p.x - 50;else if (offset < -50) this.dragStart = p.x + 50;
          var verticalOffset = p.y - this.dragStartY;
          if (verticalOffset > 38) this.dragStartY = p.y - 38;else if (verticalOffset < -38) this.dragStartY = p.y + 38;
          var dx = Math.max(-50, Math.min(50, p.x - this.dragStart));
          this.player.setTouchKey(KeyCode.KEY_A, dx < -9);
          this.player.setTouchKey(KeyCode.KEY_D, dx > 9);
          var dy = (p.y - this.dragStartY) * .7;
          this.placeDragPad(this.dragStart, this.dragStartY);
          this.dragKnob.setPosition(dx, dy);
        };
        _proto.endDrag = function endDrag() {
          if (this.dragId === null) return;
          this.dragId = null;
          this.player.setTouchKey(KeyCode.KEY_A, false);
          this.player.setTouchKey(KeyCode.KEY_D, false);
          this.dragKnob.setPosition(0, 0);
          this.dragPad.getComponent(UIOpacity).opacity = 72;
          this.dragPad.setPosition(this.dragIdleX, this.dragIdleY);
        };
        _proto.onPadUp = function onPadUp(event) {
          var id = event.getID();
          if (id == null) return;
          if (id === this.dragId) {
            this.endDrag();
            return;
          }
          var pad = this.touchOwners.get(id);
          if (pad === undefined) return;
          this.touchOwners["delete"](id);
          if (Array.from(this.touchOwners.values()).indexOf(pad) >= 0) return;
          this.player.setTouchKey(this.padKeys[pad], false);
          this.pads[pad].getChildByName('Face').setScale(1, 1, 1);
        };
        _proto.clearTouches = function clearTouches() {
          var _this3 = this;
          this.endDrag();
          this.touchOwners.forEach(function (pad) {
            _this3.player.setTouchKey(_this3.padKeys[pad], false);
            _this3.pads[pad].getChildByName('Face').setScale(1, 1, 1);
          });
          this.touchOwners.clear();
        };
        _proto.update = function update(dt) {
          var size = view.getVisibleSize();
          if (size.width !== this.width || size.height !== this.height) this.layout();
          if (this.mode === 'fight' || this.mode === 'win') this.advanceDamageNumbers(dt);
          if (this.mode === 'fight') {
            this.lessonTime = Math.max(0, this.lessonTime - dt);
            this.lesson.node.active = this.lessonTime > 0;
            if (this.nextWave > 0) {
              this.nextWave = Math.max(0, this.nextWave - dt);
              if (!this.nextWave) {
                this.wave++;
                this.spawnWave();
              }
            }
            var ticks = this.hero.dodgeCooldownTicks;
            var title = ticks ? (Math.ceil(ticks * FIXED_DT * 10) / 10).toFixed(1) : '闪避';
            if (this.dodgeCaption.string !== title) this.dodgeCaption.string = title;
            var seconds = Math.ceil(this.hero.skillCooldownTicks * FIXED_DT);
            var skillTitle = seconds ? seconds + ' 秒' : weaponSkills[this.hero.weapon].name;
            if (this.skillCaption.string !== skillTitle) this.skillCaption.string = skillTitle;
            var charge = Math.floor(this.hero.ultimateCharge);
            if (charge !== this.shownUltimateCharge) {
              this.ultimateCaption.string = charge >= 100 ? '墨环就绪' : '墨环 ' + charge + '%';
              this.drawPad(4, charge);
              this.shownUltimateCharge = charge;
            }
          }
        };
        _proto.layout = function layout() {
          var _this4 = this;
          var size = view.getVisibleSize();
          this.width = size.width;
          this.height = size.height;
          this.home.layout(this.width, this.height);
          this.desk.layout(this.width, this.height);
          var fit = Math.min(this.width / 1140, this.height / 600);
          this.strip.node.setScale(fit, fit, 1);
          var safe = sys.getSafeAreaRect(false);
          var x = Math.min(this.width / 2 - 24 - Math.max(0, this.width - safe.x - safe.width), 665);
          var left = Math.max(-this.width / 2 + 24 + Math.max(0, safe.x), -665);
          var top = this.height / 2 - 52 - Math.max(0, this.height - safe.y - safe.height);
          var bottom = -this.height / 2 + 62 + Math.max(0, safe.y);
          this.barWidth = Math.max(140, Math.min(272, this.width * .22));
          this.meters[0].setPosition(left + this.barWidth / 2, top);
          this.meters[0].getChildByName('Name').setPosition(-this.barWidth / 2 + 25, 10);
          this.meterValues[0].node.setPosition(this.barWidth / 2 - 43, 10);
          this.pause.setPosition(x - 45, top);
          this.pageBanner.setPosition(0, top);
          this.lesson.node.setPosition(0, top - 50);
          this.dragMinX = -this.width / 2 + 72 + Math.max(0, safe.x);
          this.dragMinY = -this.height / 2 + 72 + Math.max(0, safe.y);
          this.dragIdleX = Math.max(this.dragMinX, left + 85);
          this.dragIdleY = Math.max(this.dragMinY, bottom);
          if (this.dragId === null) this.dragPad.setPosition(this.dragIdleX, this.dragIdleY);
          this.pads[0].setPosition(x - 160, bottom - 4);
          this.pads[1].setPosition(x - 53, bottom);
          [2, 3, 4].forEach(function (index, slot) {
            return _this4.pads[index].setPosition(x - 170 - (2 - slot) * 87, bottom + 85);
          });
          plate(this.shade, this.width * 1.5, this.height * 1.35, new Color(36, 42, 35, 117), 0);
          this.refreshHealth();
        };
        _proto.refreshHealth = function refreshHealth() {
          var _this5 = this;
          [this.hero].concat(this.enemies).forEach(function (f, i) {
            var compact = i > 0;
            if (compact) _this5.meters[i].active = f.isAlive && _this5.activeEnemies.indexOf(f) >= 0;
            if (compact && !_this5.meters[i].active) return;
            var w = compact ? 76 : _this5.barWidth;
            var bar = compact ? 64 : w - 30;
            var y = compact ? -11 : -14;
            var h = compact ? 4 : 8;
            var g = _this5.meters[i].getComponent(Graphics) || _this5.meters[i].addComponent(Graphics);
            g.clear();
            rounded(g, w, compact ? 30 : 51, compact ? softInk : hudPaper, compact ? 8 : 13);
            _this5.meterValues[i].string = compact ? String(f.hp) : f.hp + ' / ' + f.maxHp;
            g.fillColor = compact ? new Color(104, 109, 95) : ruledPaper;
            g.roundRect(-bar / 2, y, bar, h, h / 2);
            g.fill();
            var length = bar * Math.max(0, Math.min(1, f.hp / Math.max(1, f.maxHp)));
            if (length > 0) {
              g.fillColor = compact ? new Color(228, 159, 146) : f.hp <= f.maxHp * .25 ? cinnabar : celadon;
              g.roundRect(-bar / 2, y, length, h, Math.min(h / 2, length / 2));
              g.fill();
            }
          });
        };
        _proto.showDamageNumber = function showDamageNumber(enemy, amount) {
          var index = this.nextNumber;
          this.nextNumber = (index + 1) % this.damageNumbers.length;
          var n = this.damageNumbers[index],
            p = enemy.node.position;
          var crit = enemy.criticalImpact;
          n.age = 0;
          n.drift = index % 2 ? -20 : 20;
          var margin = crit ? 83 : 50;
          var edge = Math.max(0, this.width / 2 - margin);
          n.x = Math.max(-edge, Math.min(edge, p.x + n.drift));
          var meter = this.meters[this.enemies.indexOf(enemy) + 1];
          n.y = p.y + meter.position.y + 40;
          n.label.string = (crit ? '暴击 ' : '') + '-' + amount;
          n.label.fontSize = crit ? 34 : 28;
          n.label.lineHeight = n.label.fontSize + 8;
          n.label.color = crit ? cinnabar : lampblack;
          n.opacity.opacity = 255;
          n.label.node.setPosition(n.x, n.y);
          n.label.node.setScale(.9, .9, 1);
          n.label.node.active = true;
        };
        _proto.advanceDamageNumbers = function advanceDamageNumbers(dt) {
          var visible = false;
          for (var _iterator = _createForOfIteratorHelperLoose(this.damageNumbers), _step; !(_step = _iterator()).done;) {
            var n = _step.value;
            if (!n.label.node.active) continue;
            n.age += dt;
            var t = n.age / FLOAT_TIME;
            if (t >= 1) {
              n.label.node.active = false;
              continue;
            }
            visible = true;
            var rise = 1 - (1 - t) * (1 - t);
            var scale = t < .15 ? .9 + 2 * t : Math.max(1, 1.2 - (t - .15) * 1.1);
            n.label.node.setPosition(n.x + n.drift * t, n.y + 56 * rise);
            n.label.node.setScale(scale, scale, 1);
            n.opacity.opacity = Math.round(255 * Math.min(1, (1 - t) / .36));
          }
          if (!visible && this.mode === 'win') this.shade.active = this.panel.active = true;
        };
        _proto.onDamage = function onDamage(defender, _attacker, amount) {
          if (this.mode !== 'fight') return;
          if (defender !== this.hero && this.activeEnemies.indexOf(defender) >= 0 && amount > 0) this.showDamageNumber(defender, amount);
          this.refreshHealth();
          if (!this.hero.isAlive) this.setMode('loss');else if (this.activeEnemies.every(function (enemy) {
            return !enemy.isAlive;
          })) {
            if (this.wave + 1 < pages[this.stage].waves.length) this.nextWave = .66;else {
              if (this.stage === 4) {
                this.cleared = true;
                markDraftCleared();
                this.checkpoint(null);
              }
              this.setMode('win');
            }
          }
        };
        _proto.checkpoint = function checkpoint(b) {
          this.bookmark = b;
          saveBookmark(b);
        };
        _proto.restore = function restore() {
          var _b$ultimateCharge;
          var b = this.bookmark;
          if (!b) return;
          this.desk.weapon = b.weapon;
          this.desk.blessing = b.blessing;
          // 第五关旧书签未记录 atBoss，仍然直接续读 Boss。
          var wave = b.stage === 4 && b.atBoss !== false ? pages[b.stage].waves.length - 1 : 0;
          this.beginPage(b.stage, b.hp, wave, (_b$ultimateCharge = b.ultimateCharge) != null ? _b$ultimateCharge : 0);
        };
        _proto.beginPage = function beginPage(stage, hp, wave, ultimateCharge) {
          if (wave === void 0) {
            wave = 0;
          }
          if (ultimateCharge === void 0) {
            ultimateCharge = 0;
          }
          this.stage = stage;
          this.wave = wave;
          this.nextWave = 0;
          this.setMode('fight');
          var f = this.hero,
            a = attributes(this.desk.weapon, this.desk.blessing);
          f.weapon = this.desk.weapon;
          f.maxHp = a.hp;
          f.power = a.attack;
          f.cooldownScale = a.cooldown;
          f.reset();
          f.hp = Math.min(hp, a.hp);
          f.ultimateCharge = ultimateCharge;
          f.node.setPosition(-245, GROUND_Y);
          var portrait = f.node.getComponentInChildren(FighterView);
          portrait.facing = f.facing;
          portrait.applyFacing();
          portrait.redraw();
          var arena = this.world.getComponentInChildren(ArenaView);
          arena.draftPage = stage;
          arena.redraw();
          this.lesson.string = pages[stage].lesson;
          this.lessonTime = 5;
          this.lesson.node.active = true;
          this.damageNumbers.forEach(function (n) {
            return n.label.node.active = false;
          });
          this.spawnWave();
        };
        _proto.spawnWave = function spawnWave() {
          var _this6 = this;
          this.combat.clearEncounter();
          var page = pages[this.stage];
          var wave = page.waves[this.wave];
          var boss = wave[0] === 'boss';
          if (boss) {
            this.hero.hp = Math.max(this.hero.hp, Math.ceil(this.hero.maxHp * BOSS_MIN_HEALTH));
            this.checkpoint({
              stage: this.stage,
              hp: this.hero.hp,
              weapon: this.desk.weapon,
              blessing: this.desk.blessing,
              atBoss: true,
              ultimateCharge: this.hero.ultimateCharge
            });
            this.lesson.string = '大橡皮：举臂挥击，俯身冲锋';
            this.lessonTime = 4;
          }
          var heroX = this.hero.node.position.x;
          var edge = Math.max(185, Math.min(535, this.width / 2 - 75, ARENA_RIGHT - 65, -ARENA_LEFT - 65));
          var first = this.wave % 2 ? -edge : edge;
          var positions = [first, -first, first * .64, -first * .64];
          var safe = positions.filter(function (x) {
            return Math.abs(x - heroX) >= 125;
          });
          var spawn = safe.concat(positions.filter(function (x) {
            return safe.indexOf(x) < 0;
          }));
          this.activeEnemies = this.enemies.slice(0, wave.length);
          this.enemies.forEach(function (enemy, index) {
            var kind = wave[index];
            if (!kind) {
              enemy.node.active = false;
              return;
            }
            enemy.enemyKind = kind;
            enemy.maxHp = boss ? 310 : kind === 'archer' ? Math.round(page.soldierHp * .86) : page.soldierHp;
            enemy.power = boss ? 19 : page.damage;
            enemy.moveRate = page.moveRate;
            enemy.attackRate = page.attackRate;
            enemy.reset();
            var x = spawn[index];
            enemy.node.setPosition(x, GROUND_Y);
            enemy.facing = heroX < x ? -1 : 1;
            var hurt = enemy.node.getChildByName('Hurtbox');
            hurt.setPosition(0, boss ? 125 : 80);
            hurt.getComponent(UITransform).setContentSize(boss ? 86 : 50, boss ? 250 : 155);
            _this6.meters[index + 1].setPosition(0, boss ? 298 : kind === 'archer' ? 202 : 185);
            enemy.node.active = true;
            var portrait = enemy.node.getComponentInChildren(FighterView);
            portrait.facing = enemy.facing;
            portrait.applyFacing();
            portrait.redraw();
          });
          this.combat.setEnemies(this.activeEnemies);
          this.player.opponents = this.activeEnemies;
          this.pageLabel.string = '1-' + (this.stage + 1) + '　' + page.name + '　' + (boss ? '大橡皮' : '第 ' + (this.wave + 1) + ' 波 / ' + page.waves.length);
          this.refreshHealth();
        };
        _proto.onHide = function onHide() {
          if (this.mode === 'fight') this.setMode('pause');
        };
        _proto.adaptWebViewport = function adaptWebViewport() {
          var _this$portraitQuery;
          var _screen$windowSize = screen.windowSize,
            width = _screen$windowSize.width,
            height = _screen$windowSize.height;
          if ((_this$portraitQuery = this.portraitQuery) != null && _this$portraitQuery.matches || width <= 0 || height <= 0) return;
          var design = view.getDesignResolutionSize();
          var fitWidth = width / height < design.width / design.height;
          if (fitWidth !== this.fitWebWidth) {
            this.fitWebWidth = fitWidth;
            view.setDesignResolutionSize(design.width, design.height, fitWidth ? ResolutionPolicy.FIXED_WIDTH : ResolutionPolicy.FIXED_HEIGHT);
          }
          this.layout();
        };
        _proto.setMode = function setMode(mode) {
          var _this$bookmark$stage, _this$bookmark;
          this.clearTouches();
          this.mode = mode;
          var fighting = mode === 'fight';
          var home = mode === 'home';
          var menu = home || mode === 'desk' || mode === 'story';
          this.home.node.active = home;
          this.desk.node.active = mode === 'desk';
          if (mode === 'desk') this.desk.open(this.bookmark, this.cleared);
          this.strip.node.active = mode === 'story';
          this.world.active = !menu;
          this.meters[0].active = !menu;
          this.pageBanner.active = fighting;
          this.lesson.node.active = fighting && this.lessonTime > 0;
          this.player.enabled = fighting;
          this.combat.enabled = fighting;
          for (var _i = 0, _arr = [this.hero].concat(this.enemies); _i < _arr.length; _i++) {
            var f = _arr[_i];
            f.node.getComponentInChildren(FighterView).enabled = mode !== 'pause';
          }
          this.controls.active = this.pause.active = fighting;
          this.shade.active = this.panel.active = !menu && !fighting;
          if (mode === 'win' && this.damageNumbers.some(function (n) {
            return n.label.node.active;
          })) this.shade.active = this.panel.active = false;
          this.hints.active = true;
          if (fighting || menu) return;
          var _final = this.stage === 4;
          var _ref = mode === 'pause' ? ['已暂停', '继续对战', this.pauseHint] : mode === 'loss' ? ['挑战失败', '从存档点重试', '书签停在第 ' + (((_this$bookmark$stage = (_this$bookmark = this.bookmark) == null ? void 0 : _this$bookmark.stage) != null ? _this$bookmark$stage : 0) + 1) + ' 关'] : _final ? ['草稿页已守住', '返回备战', '墨沿着残线，补上了这一页。'] : ['第 ' + (this.stage + 1) + ' 关完成', '进入下一关', '下一关 · ' + pages[this.stage + 1].name + '　回复 30% 生命'],
            title = _ref[0],
            action = _ref[1],
            hint = _ref[2];
          this.title.string = title;
          this.action.string = action;
          this.hints.getComponent(Label).string = hint;
        };
        _proto.onAction = function onAction() {
          if (this.mode === 'pause') {
            this.setMode('fight');
          } else if (this.mode === 'loss') this.restore();else if (this.mode === 'win') {
            if (this.stage === 4) {
              this.setMode('desk');
              return;
            }
            var f = this.hero,
              hp = Math.min(f.maxHp, f.hp + Math.round(f.maxHp * .3));
            var stage = this.stage + 1;
            if (stage === 2 || stage === 4) this.checkpoint({
              stage: stage,
              hp: hp,
              weapon: this.desk.weapon,
              blessing: this.desk.blessing,
              atBoss: false,
              ultimateCharge: f.ultimateCharge
            });
            this.beginPage(stage, hp, 0, f.ultimateCharge);
          }
        };
        _proto.onDestroy = function onDestroy() {
          CombatEvents.off(EVT_DAMAGED, this.onDamage, this);
          game.off(Game.EVENT_HIDE, this.onHide, this);
          if (this.portraitQuery) {
            if (this.portraitQuery.removeEventListener) this.portraitQuery.removeEventListener('change', this.onWebOrientation);else this.portraitQuery.removeListener(this.onWebOrientation);
            screen.off('window-resize', this.adaptWebViewport, this);
            screen.off('orientation-change', this.adaptWebViewport, this);
          }
        };
        return DuelUI;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/EnemyArt.ts", ['cc'], function (exports) {
  var cclegacy, Color;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      Color = module.Color;
    }],
    execute: function () {
      exports({
        drawEraser: drawEraser,
        drawPencilArcher: drawPencilArcher,
        drawWeapon: drawWeapon
      });
      cclegacy._RF.push({}, "c9d979a6dtIlKvbu0qTV+ad", "EnemyArt", undefined);
      var graphite = new Color(56, 59, 63);
      var rubber = new Color(232, 160, 160);
      var paper = new Color(245, 243, 235);
      var guide = new Color(156, 157, 151);
      var red = new Color(204, 60, 43);
      var wood = new Color(218, 180, 132);
      function line(g, ax, ay, bx, by, w, c) {
        g.strokeColor = c;
        g.lineWidth = w;
        g.moveTo(ax, ay);
        g.lineTo(bx, by);
        g.stroke();
        g.fillColor = c;
        g.circle(ax, ay, w / 2);
        g.circle(bx, by, w / 2);
        g.fill();
      }
      function segment(g, a, b, w, c) {
        line(g, a.x, a.y, b.x, b.y, w, c);
      }
      function block(g, x, y, w, h, border, fill, edge) {
        for (var _i = 0, _arr = [0, border]; _i < _arr.length; _i++) {
          var inset = _arr[_i];
          var a = w / 2 - inset,
            b = h / 2 - inset,
            r = Math.min(b / 2, border * 1.2);
          g.fillColor = inset ? fill : edge;
          g.moveTo(x - a + r, y - b);
          g.lineTo(x + a - r, y - b);
          g.lineTo(x + a, y - b + r);
          g.lineTo(x + a, y + b - r);
          g.lineTo(x + a - r, y + b);
          g.lineTo(x - a + r, y + b);
          g.lineTo(x - a, y + b - r);
          g.lineTo(x - a, y - b + r);
          g.close();
          g.fill();
        }
      }
      function triangle(g, ax, ay, bx, by, cx, cy, c) {
        g.fillColor = c;
        g.moveTo(ax, ay);
        g.lineTo(bx, by);
        g.lineTo(cx, cy);
        g.close();
        g.fill();
      }
      function drawEraser(g, p, warning, flashing, defeated, boss) {
        if (boss === void 0) {
          boss = false;
        }
        var c = flashing && !defeated ? guide : graphite;
        var pink = flashing && !defeated ? paper : rubber;
        var x = p.neck.x,
          y = p.neck.y + 21;
        if (defeated) {
          block(g, x + 4, 28, 32, 30, 3, pink, guide);
          for (var _i2 = 0, _arr2 = [[-17, 2.6], [-10, 3.1], [1, 1.9], [9, 2.7], [18, 2]]; _i2 < _arr2.length; _i2++) {
            var _arr2$_i = _arr2[_i2],
              offset = _arr2$_i[0],
              r = _arr2$_i[1];
            g.fillColor = offset > 0 ? guide : rubber;
            g.circle(x + offset, 2 + Math.abs(offset) % 5, r);
            g.fill();
          }
          line(g, x + 17, 46, x + 22, 53, 2, rubber);
          line(g, x + 21, 41, x + 29, 48, 2, rubber);
          return;
        }
        var w = 4.8;
        for (var i = 3; i < y + 29; i += 10) {
          line(g, x, i, x, Math.min(i + 4, y + 29), 1.05, guide);
        }
        segment(g, p.hip, p.backKnee, w, c);
        segment(g, p.backKnee, p.backFoot, w, c);
        segment(g, p.hip, p.frontKnee, w, c);
        // Leave an actual break in the shin so the paper underneath shows through.
        var k = p.frontKnee,
          f = p.frontFoot;
        line(g, k.x, k.y, k.x + (f.x - k.x) * .23, k.y + (f.y - k.y) * .23, w, c);
        line(g, k.x + (f.x - k.x) * .64, k.y + (f.y - k.y) * .64, f.x, f.y, w, c);
        segment(g, p.hip, p.neck, w + .5, c);
        line(g, x, p.neck.y, x, y, w, c);
        for (var _i3 = 0, _arr3 = [[p.backElbow, p.backHand], [p.frontElbow, p.frontHand]]; _i3 < _arr3.length; _i3++) {
          var _arr3$_i = _arr3[_i3],
            elbow = _arr3$_i[0],
            hand = _arr3$_i[1];
          segment(g, p.neck, elbow, w, c);
          segment(g, elbow, hand, w, c);
        }
        block(g, x, y, boss ? 57 : 40, 40, 5, pink, c);
        if (boss) {
          for (var _i4 = 0, _arr4 = [-1, 0, 1]; _i4 < _arr4.length; _i4++) {
            var _i5 = _arr4[_i4];
            triangle(g, x + 13 * _i5 - 7, y + 18, x + 13 * _i5, y + (_i5 ? 30 : 36), x + 13 * _i5 + 7, y + 18, c);
          }
          block(g, p.frontHand.x + 5, p.frontHand.y, 41, 29, 4, pink, c);
        }
        line(g, x - 14, y - 5, x - 5, y + 13, 2.6, paper);
        line(g, x + 5, y - 14, x + 14, y - 4, 2.6, paper);
        line(g, x - 10, y + 3, x - 3, y - 2, 3.7, c);
        line(g, x + 3, y - 2, x + 10, y + 3, 3.7, c);
        if (!boss) block(g, p.frontHand.x + 3, p.frontHand.y, 28, 22, 3.2, pink, c);
        if (warning) {
          // Beside the face to leave the overhead HP number legible.
          line(g, x + 27, y + 15, x + 27, y + 24, 2.8, red);
          g.fillColor = red;
          g.circle(x + 27, y + 10, 1.8);
          g.fill();
        }
      }

      /** Standalone archer artwork for a later encounter. Aim runs from resting to full draw. */
      function drawPencilArcher(g, aim, walk) {
        if (aim === void 0) {
          aim = 0;
        }
        if (walk === void 0) {
          walk = 0;
        }
        var t = Math.max(0, Math.min(1, aim));
        line(g, -15 - 9 * walk, 1 + Math.max(0, walk) * 8, 0, 54, 4.8, graphite);
        line(g, 0, 54, 14 + 9 * walk, 1 + Math.max(0, -walk) * 8, 4.8, graphite);
        line(g, 0, 54, 0, 109, 5, graphite);
        line(g, 0, 97, 22, 99 + 3 * t, 4.2, graphite);
        line(g, 22, 99 + 3 * t, 52, 100, 4.2, graphite);
        var drawX = 36 - 37 * t;
        line(g, 0, 97, -12, 83 + 12 * t, 4.1, graphite);
        line(g, -12, 83 + 12 * t, drawX, 100, 4.1, graphite);
        g.fillColor = graphite;
        g.circle(0, 123, 18);
        g.fill();
        g.fillColor = paper;
        g.circle(0, 123, 13.7);
        g.fill();
        g.fillColor = graphite;
        g.circle(5, 124, 2.8);
        g.circle(12, 124, 2.4);
        g.fill();
        triangle(g, -16, 134, 0, 181, 16, 134, graphite);
        triangle(g, -12, 137, 0, 170, 12, 137, wood);
        triangle(g, -4, 161, 0, 177, 5, 161, graphite);
        g.strokeColor = graphite;
        g.lineWidth = 4.6;
        g.moveTo(43, 149);
        g.bezierCurveTo(66, 122, 67, 79, 43, 51);
        g.stroke();
        line(g, 43, 149, drawX, 100, 1.3, graphite);
        line(g, drawX, 100, 43, 51, 1.3, graphite);
        var tip = drawX + 66;
        block(g, drawX + 27, 100, 55, 8, 1.5, wood, graphite);
        block(g, drawX + 2, 100, 8, 9, 1.4, rubber, graphite);
        triangle(g, tip - 13, 104, tip, 100, tip - 13, 96, graphite);
        if (t > .8) for (var x = tip + 6; x < tip + 68; x += 10) line(g, x, 100, x + 5, 100, 1.4, red);
      }
      function drawWeapon(g, id, x, y, strike, degrees) {
        if (degrees === void 0) {
          degrees = strike ? 7 : 24;
        }
        var length = [50, 31, 90, 36][id];
        if (!length) return;
        var angle = degrees * Math.PI / 180,
          c = Math.cos(angle),
          s = Math.sin(angle);
        var px = function px(u, v) {
          return x + c * u - s * v;
        };
        var py = function py(u, v) {
          return y + s * u + c * v;
        };
        var stroke = function stroke(a, b, d, e, w, color) {
          return line(g, px(a, b), py(a, b), px(d, e), py(d, e), w, color);
        };
        var polygon = function polygon(coords, color) {
          g.fillColor = color;
          g.moveTo(px(coords[0], coords[1]), py(coords[0], coords[1]));
          for (var i = 2; i < coords.length; i += 2) g.lineTo(px(coords[i], coords[i + 1]), py(coords[i], coords[i + 1]));
          g.close();
          g.fill();
        };
        stroke(-5, 0, length, 0, id === 2 ? 3 : 4, graphite);
        if (id === 0) {
          polygon([7, 5, length, 0, 13, -4], graphite);
          stroke(7, -5, 7, 6, 2.5, wood);
        } else if (id === 1) {
          stroke(0, 0, length - 3, 14, 2.5, graphite);
          g.fillColor = wood;
          g.circle(x, y, 3);
          g.fill();
        } else if (id === 2) polygon([length - 13, 4, length + 7, 0, length - 11, -4], graphite);else {
          polygon([25, -13, 47, -13, 47, 13, 25, 13], graphite);
          polygon([27, -10, 45, -10, 45, 10, 27, 10], guide);
          stroke(27, -11, 45, -11, 3, red);
        }
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Fighter.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ChapterOne.ts', './DuelConstants.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Component, weapons, MAX_HP, FACING_RIGHT, FIXED_DT, GROUND_Y, INK_ACTIVE, ATTACK_ACTIVE, HIT_FLASH_TIME, ATTACK_HITSTUN, INK_RADIUS, ENEMY_WINDUP, ATTACK_WINDUP, ENEMY_RECOVERY, ATTACK_RECOVERY;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Component = module.Component;
    }, function (module) {
      weapons = module.weapons;
    }, function (module) {
      MAX_HP = module.MAX_HP;
      FACING_RIGHT = module.FACING_RIGHT;
      FIXED_DT = module.FIXED_DT;
      GROUND_Y = module.GROUND_Y;
      INK_ACTIVE = module.INK_ACTIVE;
      ATTACK_ACTIVE = module.ATTACK_ACTIVE;
      HIT_FLASH_TIME = module.HIT_FLASH_TIME;
      ATTACK_HITSTUN = module.ATTACK_HITSTUN;
      INK_RADIUS = module.INK_RADIUS;
      ENEMY_WINDUP = module.ENEMY_WINDUP;
      ATTACK_WINDUP = module.ATTACK_WINDUP;
      ENEMY_RECOVERY = module.ENEMY_RECOVERY;
      ATTACK_RECOVERY = module.ATTACK_RECOVERY;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "346c7wWrF9Bp4YaMwspYJ2V", "Fighter", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      // 与 ChapterOne.weapons 同序。范围是相对脚底的前后距离和高度，伤害、击退均为每段倍率。
      var weaponSkills = exports('weaponSkills', [{
        name: '踏锋',
        cooldown: 4,
        windup: .12,
        active: .18,
        recovery: .19,
        hits: 1,
        stride: 116,
        damageScale: 2.5,
        knockback: 1.25,
        front: 144,
        back: 0,
        bottom: 36,
        top: 136,
        stun: .26
      }, {
        name: '连刺',
        cooldown: 4,
        windup: .09,
        active: .40,
        recovery: .18,
        hits: 4,
        stride: 0,
        damageScale: 1,
        knockback: 0,
        front: 122,
        back: 0,
        bottom: 44,
        top: 138,
        stun: .18
      }, {
        name: '横扫',
        cooldown: 5,
        windup: .19,
        active: .22,
        recovery: .25,
        hits: 1,
        stride: 0,
        damageScale: 2,
        knockback: 3.5,
        front: 218,
        back: 0,
        bottom: 20,
        top: 164,
        stun: .3
      }, {
        name: '落印',
        cooldown: 6,
        windup: .26,
        active: .18,
        recovery: .31,
        hits: 1,
        stride: 0,
        damageScale: 2.2,
        knockback: 1.1,
        front: 154,
        back: 50,
        bottom: 0,
        top: 106,
        stun: .65
      }]);
      var FighterState = exports('FighterState', /*#__PURE__*/function (FighterState) {
        FighterState["Idle"] = "idle";
        FighterState["Move"] = "move";
        FighterState["Jump"] = "jump";
        FighterState["Fall"] = "fall";
        FighterState["Dodge"] = "dodge";
        FighterState["Attack"] = "attack";
        FighterState["Hit"] = "hit";
        FighterState["Down"] = "down";
        return FighterState;
      }({}));

      /** 攻击三段：起手 → 有效 → 收招。None 表示没在出拳 */
      var AttackPhase = exports('AttackPhase', /*#__PURE__*/function (AttackPhase) {
        AttackPhase["None"] = "none";
        AttackPhase["Windup"] = "windup";
        AttackPhase["Active"] = "active";
        AttackPhase["Recovery"] = "recovery";
        return AttackPhase;
      }({}));

      /**
       * 角色的“数据层”：只存 HP、速度、朝向、状态、攻击阶段。
       * 不碰节点位置、不画图 —— 位置由控制器写 transform，画面由 FighterView 画。
       */
      var Fighter = exports('Fighter', (_dec = ccclass('Fighter'), _dec2 = property({
        tooltip: 'HP 上限'
      }), _dec3 = property({
        tooltip: '勾选表示这是玩家控制的角色'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Fighter, _Component);
        function Fighter() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "maxHp", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "isPlayer", _descriptor2, _assertThisInitialized(_this));
          _this.hp = MAX_HP;
          _this.facing = FACING_RIGHT;
          _this.vx = 0;
          _this.vy = 0;
          _this.state = FighterState.Idle;
          /** 受击僵硬剩余时间；> 0 时不能移动、不能出拳 */
          _this.hitstun = 0;
          /** 受击反馈使用战斗的固定步长时钟，暂停时也会停住。 */
          _this.approachSpeed = 0;
          _this.momentumTicks = 0;
          _this.rushStrike = false;
          _this.plungeStrike = false;
          _this.criticalImpact = false;
          _this.hitFlash = 0;
          _this.impactX = 0;
          _this.impactY = 96;
          _this.movementStopTicks = 0;
          _this.dodgeTicks = 0;
          _this.dodgeCooldownTicks = 0;
          _this.skillCooldownTicks = 0;
          _this.ultimateCharge = 0;
          _this.activeSkill = null;
          _this.chargedSerial = -1;
          _this.castingInk = false;
          _this.enemyKind = 'soldier';
          _this.moveRate = 1;
          _this.attackRate = 1;
          _this.weapon = -1;
          _this.power = 10;
          _this.cooldownScale = 1;
          _this.charging = false;
          /** 攻击阶段与剩余时间 */
          _this.attackPhase = AttackPhase.None;
          _this.attackTimer = 0;
          /** 每个有效段独立编号，复用敌人节点时也保持递增。 */
          _this.attackSerial = 0;
          _this.comboStage = 0;
          _this.linkTime = 0;
          _this.received = new Map();
          /** 由 PlayerController 置 true：说明这个角色的位移由控制器积分，其他人不许直接写位置 */
          _this.isControllerDriven = false;
          return _this;
        }
        var _proto = Fighter.prototype;
        _proto.breakCombo = function breakCombo() {
          this.comboStage = 0;
          this.linkTime = 0;
        };
        _proto.onLoad = function onLoad() {
          this.hp = this.maxHp;
        }

        /** 重开时由 GameManager 调用（第四步 B 接入按钮） */;
        _proto.reset = function reset() {
          this.hp = this.maxHp;
          this.vx = 0;
          this.vy = 0;
          this.facing = FACING_RIGHT;
          this.state = FighterState.Idle;
          this.hitstun = 0;
          this.hitFlash = 0;
          this.approachSpeed = this.momentumTicks = 0;
          this.rushStrike = this.plungeStrike = this.criticalImpact = false;
          this.movementStopTicks = 0;
          this.dodgeTicks = this.dodgeCooldownTicks = 0;
          this.skillCooldownTicks = this.ultimateCharge = 0;
          this.activeSkill = null;
          this.castingInk = false;
          this.charging = false;
          this.attackPhase = AttackPhase.None;
          this.attackTimer = 0;
          this.breakCombo();
          this.received.clear();
        };
        _proto.startSkill = function startSkill() {
          var skill = weaponSkills[this.weapon];
          if (!this.isPlayer || !skill || this.skillCooldownTicks > 0) return false;
          return this.beginAttack(false, skill);
        };
        _proto.startAttack = function startAttack(inkWave) {
          if (inkWave === void 0) {
            inkWave = false;
          }
          if (inkWave && (!this.isPlayer || this.ultimateCharge < 100)) return false;
          return this.beginAttack(inkWave, null);
        };
        _proto.beginAttack = function beginAttack(inkWave, skill) {
          if (!this.isAlive || this.dodgeTicks > 0 || this.hitstun > 0 || this.attackPhase !== AttackPhase.None) {
            return false;
          }
          this.rushStrike = this.plungeStrike = false;
          this.castingInk = inkWave;
          this.activeSkill = skill;
          this.attackSerial++;
          if (inkWave || skill) {
            this.breakCombo();
            this.momentumTicks = 0;
            if (skill) this.skillCooldownTicks = Math.round(skill.cooldown * this.cooldownScale / FIXED_DT);
          } else if (this.isPlayer) this.comboStage = this.linkTime > 0 ? this.comboStage % 3 + 1 : 1;
          this.linkTime = 0;
          this.attackPhase = AttackPhase.Windup;
          this.attackTimer = this.windupDuration;
          return true;
        };
        _proto.gainInk = function gainInk(serial) {
          if (!this.isPlayer || this.castingInk || serial === this.chargedSerial) return;
          this.chargedSerial = serial;
          // 同段命中多人只记一次。连刺按实际命中的段数分摊。
          this.ultimateCharge = Math.min(100, this.ultimateCharge + (this.activeSkill ? 16 / this.activeSkill.hits : 10));
        }

        /** 由 CombatSystem 每个固定步长调用一次，推进三段计时 */;
        _proto.advanceAttack = function advanceAttack(dt) {
          var _this$activeSkill$hit, _this$activeSkill;
          if (this.attackPhase === AttackPhase.None) {
            if (this.linkTime > 0) {
              this.linkTime -= dt;
              if (this.linkTime <= 0) this.breakCombo();
            }
            return;
          }
          var hits = (_this$activeSkill$hit = (_this$activeSkill = this.activeSkill) == null ? void 0 : _this$activeSkill.hits) != null ? _this$activeSkill$hit : 1;
          var priorHit = Math.floor(this.skillProgress * hits + 1e-6);
          this.attackTimer -= dt;
          if (this.attackTimer > 1e-8) {
            if (hits > 1 && this.isHitboxActive) this.attackSerial += Math.floor(this.skillProgress * hits + 1e-6) - priorHit;
            return;
          }

          // 时间到，进入下一段
          if (this.attackPhase === AttackPhase.Windup) {
            var _this$activeSkill$act, _this$activeSkill2;
            // 空中落印等脚着地才生效。墨环起手若被打断，保留已攒墨量。
            if (this.activeSkill && this.weapon === 3 && this.node.position.y > GROUND_Y + .5) {
              this.attackTimer = 0;
              return;
            }
            if (this.castingInk) this.ultimateCharge = 0;
            this.attackPhase = AttackPhase.Active;
            this.attackTimer = (_this$activeSkill$act = (_this$activeSkill2 = this.activeSkill) == null ? void 0 : _this$activeSkill2.active) != null ? _this$activeSkill$act : this.castingInk ? INK_ACTIVE : this.charging ? 0.48 : ATTACK_ACTIVE;
          } else if (this.attackPhase === AttackPhase.Active) {
            this.attackPhase = AttackPhase.Recovery;
            this.attackTimer = this.recoveryDuration;
          } else {
            this.attackPhase = AttackPhase.None;
            this.attackTimer = 0;
            if (this.isPlayer && !this.castingInk && !this.activeSkill) this.linkTime = 0.24;
            this.activeSkill = null;
            this.castingInk = false;
          }
        }

        /**
         * 结算一次伤害；返回 true 表示这次真的扣血了。
         * by + serial 一起做去重键：同一次攻击打同一个目标，无论重叠多久都只算一次。
         */;
        _proto.takeDamage = function takeDamage(amount, by, serial) {
          if (!this.isAlive || this.dodgeTicks > 0 || !(amount > 0)) {
            return false;
          }
          if (this.received.get(by) === serial) {
            return false;
          }
          this.momentumTicks = 0;
          this.received.set(by, serial);
          by == null || by.gainInk(serial);
          this.activeSkill = null;
          this.castingInk = false;
          this.breakCombo();
          this.hp = Math.max(0, this.hp - amount);
          if (this.isAlive && this.enemyKind === 'boss' && (this.attackPhase === AttackPhase.Windup || this.attackPhase === AttackPhase.Active)) {
            this.hitFlash = HIT_FLASH_TIME;
            return true;
          }
          this.hitstun = ATTACK_HITSTUN;
          this.hitFlash = HIT_FLASH_TIME;
          // 被打了，正在出的拳也要断掉
          this.attackPhase = AttackPhase.None;
          this.attackTimer = 0;
          this.state = this.isAlive ? FighterState.Hit : FighterState.Down;
          return true;
        };
        _createClass(Fighter, [{
          key: "inkRadius",
          get: function get() {
            if (!this.castingInk || this.attackPhase !== AttackPhase.Active) return 0;
            var progress = Math.min(1, (INK_ACTIVE - this.attackTimer + FIXED_DT) / INK_ACTIVE);
            return INK_RADIUS * (1 - Math.pow(1 - progress, 2));
          }
        }, {
          key: "isAlive",
          get: function get() {
            return this.hp > 0;
          }

          /** 当前是否处于“唯一判定窗口” */
        }, {
          key: "isHitboxActive",
          get: function get() {
            return this.attackPhase === AttackPhase.Active;
          }
        }, {
          key: "windupDuration",
          get: function get() {
            var _weapons$this$weapon$, _weapons$this$weapon;
            if (this.activeSkill) return this.activeSkill.windup;
            if (this.castingInk) return 0.12;
            if (this.enemyKind === 'boss') return (this.charging ? 0.85 : 0.62) / this.attackRate;
            if (this.enemyKind === 'archer') return 0.85 / this.attackRate;
            if (!this.isPlayer) return ENEMY_WINDUP / this.attackRate;
            return (this.comboStage === 3 ? 0.16 : ATTACK_WINDUP) * ((_weapons$this$weapon$ = (_weapons$this$weapon = weapons[this.weapon]) == null ? void 0 : _weapons$this$weapon.tempo) != null ? _weapons$this$weapon$ : 1);
          }
        }, {
          key: "recoveryDuration",
          get: function get() {
            var _weapons$this$weapon$2, _weapons$this$weapon2;
            if (this.activeSkill) return this.activeSkill.recovery;
            if (this.castingInk) return 0.18;
            if (this.enemyKind === 'boss') return (this.charging ? 1.1 : 0.8) / this.attackRate;
            if (!this.isPlayer) return ENEMY_RECOVERY / this.attackRate;
            return (this.comboStage === 3 ? 0.28 : ATTACK_RECOVERY) * ((_weapons$this$weapon$2 = (_weapons$this$weapon2 = weapons[this.weapon]) == null ? void 0 : _weapons$this$weapon2.tempo) != null ? _weapons$this$weapon$2 : 1);
          }
        }, {
          key: "skillProgress",
          get: function get() {
            if (!this.activeSkill || !this.isHitboxActive) return 0;
            return Math.max(0, Math.min(1, 1 - this.attackTimer / this.activeSkill.active));
          }
        }]);
        return Fighter;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "maxHp", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return MAX_HP;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "isPlayer", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FighterView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './EnemyArt.ts', './Fighter.ts', './DuelConstants.ts'], function (exports) {
  var _extends, _applyDecoratedDescriptor, _createForOfIteratorHelperLoose, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Color, Graphics, Component, drawWeapon, drawPencilArcher, drawEraser, AttackPhase, Fighter, FighterState, GROUND_Y, HIT_FLASH_TIME, JUMP_SPEED, ATTACK_ACTIVE, INK_RADIUS, INK_CENTER_Y, INK_HEIGHT_RATIO;
  return {
    setters: [function (module) {
      _extends = module.extends;
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Color = module.Color;
      Graphics = module.Graphics;
      Component = module.Component;
    }, function (module) {
      drawWeapon = module.drawWeapon;
      drawPencilArcher = module.drawPencilArcher;
      drawEraser = module.drawEraser;
    }, function (module) {
      AttackPhase = module.AttackPhase;
      Fighter = module.Fighter;
      FighterState = module.FighterState;
    }, function (module) {
      GROUND_Y = module.GROUND_Y;
      HIT_FLASH_TIME = module.HIT_FLASH_TIME;
      JUMP_SPEED = module.JUMP_SPEED;
      ATTACK_ACTIVE = module.ATTACK_ACTIVE;
      INK_RADIUS = module.INK_RADIUS;
      INK_CENTER_Y = module.INK_CENTER_Y;
      INK_HEIGHT_RATIO = module.INK_HEIGHT_RATIO;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "b24e8LqAwVHHYDGTz0LRTr6", "FighterView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        requireComponent = _decorator.requireComponent,
        executeInEditMode = _decorator.executeInEditMode,
        menu = _decorator.menu;

      /** 二维点：单位像素，原点 = 角色脚底中点 */

      /**
       * 一套火柴人姿态。
       * 用“关节坐标”而不是“关节角度”描述：手写关键帧直观、不需要三角函数、插值就是线性插值。
       * 所有坐标都按“面朝右”来写，朝左靠节点 scale.x = -1 翻转。
       */

      /** 站立姿态（第二步先用它；第四步会加 PUNCH_POSE 等） */
      var IDLE_POSE = exports('IDLE_POSE', {
        headCenter: {
          x: 0,
          y: 138
        },
        headRadius: 18,
        neck: {
          x: 0,
          y: 118
        },
        hip: {
          x: 0,
          y: 72
        },
        frontElbow: {
          x: 16,
          y: 98
        },
        frontHand: {
          x: 26,
          y: 120
        },
        backElbow: {
          x: -14,
          y: 96
        },
        backHand: {
          x: -20,
          y: 74
        },
        frontKnee: {
          x: 13,
          y: 38
        },
        frontFoot: {
          x: 21,
          y: 0
        },
        backKnee: {
          x: -13,
          y: 40
        },
        backFoot: {
          x: -20,
          y: 0
        }
      });
      var joints = Object.keys(IDLE_POSE).filter(function (k) {
        return k !== 'headRadius';
      });
      function keyframe(changes) {
        var pose = _extends({}, IDLE_POSE);
        for (var _iterator = _createForOfIteratorHelperLoose(joints), _step; !(_step = _iterator()).done;) {
          var joint = _step.value;
          var coords = changes[joint];
          pose[joint] = coords ? {
            x: coords[0],
            y: coords[1]
          } : _extends({}, IDLE_POSE[joint]);
        }
        return pose;
      }
      var ink = new Color(20, 26, 33);
      var cinnabar = new Color(192, 54, 43);
      var inkRest = keyframe({
        neck: [0, 114],
        hip: [0, 55],
        frontElbow: [13, 102],
        frontHand: [27, 90],
        backElbow: [-12, 100],
        backHand: [-25, 86],
        frontKnee: [9, 28],
        frontFoot: [18, 0],
        backKnee: [-9, 28],
        backFoot: [-18, 0]
      });
      var punch = keyframe({
        headCenter: [17, 132],
        neck: [14, 111],
        hip: [5, 68],
        frontElbow: [44, 104],
        frontHand: [74, 97],
        backElbow: [-7, 85],
        backHand: [9, 114],
        frontKnee: [23, 34],
        backKnee: [-18, 37]
      });
      var lowWindup = keyframe({
        headCenter: [-13, 124],
        neck: [-10, 104],
        hip: [-6, 59],
        frontElbow: [-24, 78],
        frontHand: [-11, 75],
        backElbow: [6, 88],
        backHand: [18, 109],
        frontKnee: [22, 32],
        backKnee: [-20, 32]
      });
      var inkCast = keyframe({
        headCenter: [2, 128],
        neck: [1, 108],
        hip: [0, 60],
        frontElbow: [25, 98],
        frontHand: [48, 104],
        backElbow: [-23, 97],
        backHand: [-43, 105],
        frontKnee: [23, 30],
        frontFoot: [31, 0],
        backKnee: [-22, 30],
        backFoot: [-29, 0]
      });
      // 每个姿态分别设重心、肩位、持械臂、平衡臂和两只脚。抬脚发生在蓄势时，接触时踩实。

      function stance(hip, neck, elbow, hand, freeElbow, freeHand, lead, rear) {
        var lean = neck[0] - hip[0];
        var knee = function knee(foot, front) {
          var dx = foot[0] - hip[0],
            dy = foot[1] - hip[1],
            d = Math.max(1, Math.hypot(dx, dy));
          var bend = Math.sqrt(Math.max(0, 39 * 39 - d * d / 4)) * (front ? .92 : -.47);
          return [hip[0] + dx * .5 - dy * bend / d, hip[1] + dy * .5 + dx * bend / d];
        };
        return keyframe({
          hip: hip,
          neck: neck,
          headCenter: [neck[0] + lean * .2, neck[1] + 23],
          frontElbow: elbow,
          frontHand: hand,
          backElbow: freeElbow,
          backHand: freeHand,
          frontFoot: lead,
          backFoot: rear,
          frontKnee: knee(lead, true),
          backKnee: knee(rear, false)
        });
      }
      var coil = stance([-12, 56], [-25, 104], [-49, 88], [-24, 87], [-5, 86], [19, 104], [18, 9], [-32, 0]);
      var drawAcross = stance([-13, 55], [-26, 103], [-46, 82], [-70, 96], [-7, 81], [16, 95], [17, 11], [-32, 0]);
      var across = stance([12, 55], [23, 104], [53, 99], [83, 99], [-6, 90], [-33, 80], [47, 0], [-39, 0]);
      var turnOut = stance([16, 51], [34, 97], [60, 89], [88, 91], [5, 87], [-22, 72], [49, 0], [-36, 0]);
      var dip = stance([-10, 42], [-3, 89], [9, 61], [32, 45], [-27, 74], [-48, 95], [30, 0], [-42, 0]);
      var rise = stance([7, 65], [13, 115], [43, 116], [66, 133], [-9, 99], [-27, 78], [38, 0], [-31, 4]);
      var highFinish = stance([12, 72], [10, 122], [39, 137], [51, 163], [-10, 103], [-35, 91], [36, 0], [-27, 13]);
      var highStep = stance([-12, 69], [-25, 116], [4, 133], [17, 158], [-9, 92], [11, 110], [17, 25], [-26, 0]);
      var chop = stance([17, 49], [43, 90], [65, 77], [83, 57], [14, 83], [-11, 96], [54, 0], [-38, 0]);
      var chopLow = stance([19, 39], [48, 77], [70, 61], [81, 46], [23, 58], [-4, 55], [55, 0], [-40, 0]);
      var drawPoint = stance([-14, 52], [-3, 101], [-26, 84], [1, 85], [17, 88], [39, 103], [18, 8], [-35, 0]);
      var lunge = stance([21, 41], [53, 78], [82, 77], [112, 78], [24, 67], [-5, 73], [61, 0], [-40, 0]);
      var lowGuard = stance([-5, 43], [13, 84], [-10, 69], [14, 61], [33, 68], [50, 86], [42, 0], [-38, 0]);
      var lowJab = stance([12, 37], [39, 75], [65, 68], [94, 67], [15, 59], [0, 38], [50, 0], [-44, 0]);
      var crossJab = stance([6, 50], [25, 94], [54, 99], [82, 98], [0, 77], [-12, 56], [50, 0], [-44, 0]);
      var alternateJab = _extends({}, crossJab, {
        frontElbow: crossJab.backElbow,
        frontHand: crossJab.backHand,
        backElbow: crossJab.frontElbow,
        backHand: crossJab.frontHand
      });
      var pullBrush = stance([-17, 54], [-32, 99], [-52, 80], [-29, 70], [-13, 82], [5, 76], [27, 3], [-39, 0]);
      var brushPoint = stance([16, 48], [44, 89], [72, 90], [100, 94], [33, 67], [61, 92], [52, 0], [-41, 0]);
      var brushSweep = stance([9, 49], [26, 96], [52, 93], [80, 87], [5, 75], [31, 86], [49, 0], [-42, 0]);
      var brushEnd = stance([16, 42], [43, 81], [53, 57], [77, 49], [18, 65], [37, 48], [55, 0], [-40, 0]);
      var heft = stance([-13, 65], [-28, 112], [-4, 133], [8, 160], [1, 113], [12, 140], [14, 29], [-29, 0]);
      var heave = stance([-10, 72], [-26, 119], [-4, 140], [4, 168], [-4, 129], [11, 154], [13, 34], [-29, 0]);
      var hammerHit = stance([13, 45], [38, 87], [61, 70], [76, 53], [37, 60], [63, 65], [50, 0], [-39, 0]);
      var sealDown = stance([18, 34], [50, 69], [72, 54], [80, 46], [48, 48], [69, 63], [56, 0], [-43, 0]);
      function motion(ready, contact, follow, angles, stroke) {
        return {
          ready: ready,
          contact: contact,
          follow: follow,
          angles: angles,
          stroke: stroke
        };
      }
      var fallingCut = motion(highStep, chop, chopLow, [116, -29, -54], 'drop');
      var fallingBrush = motion(highStep, chop, chopLow, [100, -21, -27], 'drop');
      var hammerFall = motion(heft, hammerHit, sealDown, [116, -41, -58], 'drop');
      var flurry = motion(lowGuard, lowJab, crossJab, [0, 0, 1], 'point');
      // 每列依次是三次点按和专属技。剑首段沿胸线平切，第二段从低处反挑，第三段跨步斜落。
      var motions = [[motion(drawAcross, across, turnOut, [0, 0, -5], 'level'), motion(dip, rise, highFinish, [-57, 28, 65], 'rise'), fallingCut, motion(drawPoint, lunge, lunge, [4, 0, 0], 'point')], [motion(lowGuard, lowJab, lowJab, [8, 0, 0], 'point'), motion(drawPoint, crossJab, crossJab, [-7, 2, 2], 'point'), motion(dip, lunge, lunge, [-9, 0, 0], 'point'), flurry], [motion(pullBrush, brushPoint, brushPoint, [10, 3, 3], 'point'), motion(coil, brushSweep, brushEnd, [12, 0, -10], 'level'), motion(drawPoint, lunge, lunge, [7, 1, 1], 'point'), motion(pullBrush, brushSweep, brushEnd, [14, 2, -13], 'level')], [hammerFall, motion(dip, rise, highFinish, [-45, 26, 52], 'rise'), motion(heave, hammerHit, sealDown, [146, -46, -58], 'drop'), motion(heave, sealDown, sealDown, [139, -58, -58], 'seal')]];
      function motionFor(f) {
        if (!f.activeSkill && f.plungeStrike) return f.weapon === 3 ? hammerFall : f.weapon === 2 ? fallingBrush : fallingCut;
        return (motions[f.weapon] || motions[0])[f.activeSkill ? 3 : Math.max(0, f.comboStage - 1)];
      }
      var liftOff = keyframe({
        headCenter: [9, 144],
        neck: [6, 124],
        hip: [0, 79],
        frontElbow: [23, 135],
        frontHand: [29, 157],
        backElbow: [-17, 101],
        backHand: [-34, 94],
        frontKnee: [24, 55],
        frontFoot: [18, 25],
        backKnee: [-8, 41],
        backFoot: [-21, 5]
      });
      var tuck = keyframe({
        headCenter: [13, 124],
        neck: [8, 104],
        hip: [-4, 62],
        frontElbow: [23, 90],
        frontHand: [43, 102],
        backElbow: [-17, 104],
        backHand: [-33, 119],
        frontKnee: [32, 76],
        frontFoot: [11, 51],
        backKnee: [-22, 66],
        backFoot: [-47, 53]
      });
      var landing = keyframe({
        headCenter: [17, 107],
        neck: [11, 87],
        hip: [-4, 43],
        frontElbow: [26, 70],
        frontHand: [44, 63],
        backElbow: [-13, 80],
        backHand: [-33, 91],
        frontKnee: [29, 29],
        frontFoot: [23, 0],
        backKnee: [-26, 27],
        backFoot: [-20, 0]
      });
      var airLegs = ['frontKnee', 'frontFoot', 'backKnee', 'backFoot'];
      var eraserRest = keyframe({
        hip: [0, 58],
        neck: [0, 111],
        frontElbow: [17, 99],
        frontHand: [34, 102],
        backElbow: [-12, 100],
        backHand: [-23, 81],
        frontKnee: [9, 30],
        frontFoot: [17, 0],
        backKnee: [-10, 29],
        backFoot: [-17, 0]
      });
      var enemyReady = keyframe({
        headCenter: [-15, 126],
        neck: [-13, 106],
        hip: [-7, 62],
        frontElbow: [-34, 109],
        frontHand: [-40, 145],
        backElbow: [7, 86],
        backHand: [20, 114],
        frontKnee: [24, 32],
        backKnee: [-22, 31]
      });
      var enemySpent = keyframe({
        headCenter: [17, 122],
        neck: [12, 102],
        hip: [2, 63],
        frontElbow: [31, 81],
        frontHand: [46, 76],
        backElbow: [-13, 86],
        backHand: [-6, 102],
        frontKnee: [22, 33],
        backKnee: [-18, 30]
      });
      // 以移动距离驱动脚步。支撑脚的局部位移恰好抵消身体的位移。
      var STRIDE = 156;
      var STANCE = 0.54;
      var LEG_SEGMENT = 41;
      var TAU = 2 * Math.PI;
      function walkLeg(hip, knee, foot, phase) {
        var reach = STRIDE * STANCE / 2;
        foot.x = reach - STRIDE * phase;
        foot.y = 0;
        if (phase > STANCE) {
          var t = (phase - STANCE) / (1 - STANCE);
          // 摆动脚在世界坐标中从上一个支点缓入缓出地移到下一个。
          foot.x += STRIDE * t * t * (3 - 2 * t);
          foot.y = 21 * Math.pow(Math.sin(Math.PI * t), 2) * (1.18 - 0.36 * t);
        }
        var dx = foot.x - hip.x;
        var dy = foot.y - hip.y;
        var length = Math.hypot(dx, dy);
        var offset = Math.sqrt(Math.max(0, Math.pow(LEG_SEGMENT, 2) - Math.pow(length, 2) / 4)) / length;
        knee.x = hip.x + dx / 2 - dy * offset;
        knee.y = hip.y + dy / 2 + dx * offset;
      }
      function walkArm(shoulder, elbow, hand, swing) {
        var upper = 0.47 * swing - 0.13;
        var lower = upper + 0.63 + 0.13 * swing;
        elbow.x = shoulder.x + 24 * Math.sin(upper);
        elbow.y = shoulder.y - 24 * Math.cos(upper);
        hand.x = elbow.x + 22 * Math.sin(lower);
        hand.y = elbow.y - 22 * Math.cos(lower);
      }
      var jump = keyframe({
        frontElbow: [19, 118],
        frontHand: [28, 142],
        backHand: [-15, 103],
        frontKnee: [30, 64],
        frontFoot: [14, 35],
        backKnee: [-9, 41],
        backFoot: [-32, 29]
      });
      var fall = keyframe({
        frontElbow: [22, 108],
        frontHand: [36, 122],
        backHand: [-35, 114],
        frontKnee: [18, 46],
        frontFoot: [26, 10],
        backKnee: [-19, 42],
        backFoot: [-27, 18]
      });
      var dodge = keyframe({
        headCenter: [34, 99],
        neck: [23, 82],
        hip: [-2, 57],
        frontElbow: [6, 76],
        frontHand: [-12, 72],
        backElbow: [-4, 78],
        backHand: [-25, 72],
        frontKnee: [17, 45],
        frontFoot: [-6, 16],
        backKnee: [-21, 32],
        backFoot: [-43, 0]
      });
      var dodgeInk = new Color(96, 103, 98, 110);
      var recoil = keyframe({
        headCenter: [-17, 131],
        neck: [-11, 110],
        hip: [-3, 68],
        frontElbow: [12, 97],
        frontHand: [30, 109],
        backElbow: [-25, 91],
        backHand: [-33, 105]
      });

      /**
       * 火柴人渲染组件：挂在 Player/View、Enemy/View 上。
       * 只负责“画”，不持有 HP、速度、状态机 —— 那些属于第三步的 Fighter。
       *
       * 第四步 A 新增：读取同一个角色（父节点）上的 Fighter.hitFlash，被打时整体变白再恢复。
       */
      var FighterView = exports('FighterView', (_dec = ccclass('FighterView'), _dec2 = requireComponent(Graphics), _dec3 = menu('StickDuel/FighterView'), _dec4 = property({
        tooltip: '朝向：1 = 面朝右，-1 = 面朝左'
      }), _dec(_class = _dec2(_class = executeInEditMode(_class = _dec3(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FighterView, _Component);
        function FighterView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "facing", _descriptor, _assertThisInitialized(_this));
          _this.pose = IDLE_POSE;
          _this.blended = keyframe({});
          _this.gait = keyframe({});
          _this.attackEntry = keyframe({});
          _this.previousAttack = AttackPhase.None;
          _this.walkPhase = 0.10;
          _this.walkWeight = 0;
          _this.wasAirborne = false;
          _this.secondLift = false;
          _this.previousVy = 0;
          _this.landingTime = 0;
          _this.weaponAngle = 24;
          _this.entryAngle = 24;
          _this.previousX = 0;
          _this.previousFacing = 1;
          /** 第四步 A：数据层（父节点上的 Fighter），用来读 hitFlash */
          _this.fighter = null;
          _this.isFlashing = false;
          return _this;
        }
        var _proto = FighterView.prototype;
        _proto.start = function start() {
          var _this$node$parent$pos, _this$node$parent;
          // 父节点就是 Player / Enemy 本体，Fighter 挂在它们身上
          this.fighter = this.node.parent ? this.node.parent.getComponent(Fighter) : null;
          if (this.pose === IDLE_POSE) this.pose = this.inkHero ? inkRest : eraserRest;
          this.previousX = (_this$node$parent$pos = (_this$node$parent = this.node.parent) == null ? void 0 : _this$node$parent.position.x) != null ? _this$node$parent$pos : 0;
          this.applyFacing();
          this.redraw();
        };
        _proto.lateUpdate = function lateUpdate(dt) {
          // @executeInEditMode 会让 update 在编辑器里也执行，这里跳过
          if (!this.fighter) {
            return;
          }
          var f = this.fighter;
          if (!f.isPlayer && this.facing !== f.facing) {
            this.facing = f.facing;
            this.applyFacing();
          }
          var x = f.node.position.x;
          var dx = x - this.previousX;
          this.previousX = x;
          var airborne = f.isPlayer && f.node.position.y > GROUND_Y + .5;
          if (airborne && this.wasAirborne && f.vy > this.previousVy + 160) this.secondLift = true;
          if (!airborne) {
            this.secondLift = false;
            if (this.wasAirborne) this.landingTime = .105;
          }
          this.previousVy = f.vy;
          this.wasAirborne = airborne;
          this.landingTime = Math.max(0, this.landingTime - dt);
          if (f.attackPhase === AttackPhase.Windup && this.previousAttack !== AttackPhase.Windup) {
            this.entryAngle = this.weaponAngle;
            for (var _iterator2 = _createForOfIteratorHelperLoose(joints), _step2; !(_step2 = _iterator2()).done;) {
              var k = _step2.value;
              this.attackEntry[k].x = this.pose[k].x;
              this.attackEntry[k].y = this.pose[k].y;
            }
          }
          this.previousAttack = f.attackPhase;
          var flash = f.hitFlash > 0;
          this.isFlashing = f.hitFlash > HIT_FLASH_TIME * 0.62;
          var walking = f.state === FighterState.Move;
          if (f.isPlayer && !flash) {
            if (!f.castingInk && f.attackPhase !== AttackPhase.None) {
              this.drawStrike(f, airborne);
              return;
            }
            if (f.attackPhase === AttackPhase.None && f.state !== FighterState.Dodge) {
              this.weaponAngle = 24;
              if (airborne) {
                this.walkWeight = 0;
                var compact = this.secondLift ? tuck : jump;
                if (f.vy > 0) this.blend(compact, this.secondLift ? jump : liftOff, f.vy / JUMP_SPEED);else this.blend(compact, fall, -f.vy / (JUMP_SPEED * .85));
                return;
              }
              if (this.landingTime > 0) {
                this.walkWeight = 0;
                this.blend(inkRest, landing, this.landingTime / .105);
                return;
              }
            }
          }
          if (!flash && f.attackPhase === AttackPhase.None && (walking || f.state === FighterState.Idle && this.walkWeight > 0)) {
            this.drawWalk(dx, dt, walking);
            return;
          }
          this.walkWeight = 0;
          var rest = f.isPlayer ? inkRest : eraserRest;
          var strike = f.castingInk ? inkCast : punch;
          if (flash) this.blend(rest, recoil, Math.min(1, f.hitFlash / 0.055));else if (f.attackPhase === AttackPhase.Windup) {
            var progress = 1 - f.attackTimer / f.windupDuration;
            var ready = f.isPlayer ? lowWindup : f.charging ? dodge : enemyReady;
            this.blend(this.attackEntry, ready, f.isPlayer ? progress : progress / .55);
          } else if (f.attackPhase === AttackPhase.Active) this.setPose(strike);else if (f.attackPhase === AttackPhase.Recovery) {
            var remaining = f.attackTimer / f.recoveryDuration;
            if (f.isPlayer) this.blend(rest, strike, remaining);else if (remaining > .75) this.blend(enemySpent, punch, (remaining - .75) / .25);else this.blend(eraserRest, enemySpent, Math.min(1, remaining / .48));
          } else if (f.state === FighterState.Dodge) this.setPose(dodge);else if (f.state === FighterState.Jump) this.setPose(jump);else if (f.state === FighterState.Fall) this.setPose(fall);else this.setPose(rest);
        };
        _proto.drawStrike = function drawStrike(f, airborne) {
          var m = motionFor(f);
          var _m$angles = m.angles,
            ready = _m$angles[0],
            contact = _m$angles[1],
            follow = _m$angles[2];
          var isFlurry = m === flurry;
          if (f.attackPhase === AttackPhase.Windup) {
            var t = Math.min(1, 1 - f.attackTimer / f.windupDuration);
            var load = m.stroke === 'seal' && airborne ? 1 : .62;
            if (t < load) {
              var _k = Math.min(1, t / (load * .85));
              this.weaponAngle = this.entryAngle + (ready - this.entryAngle) * _k;
              this.blend(this.attackEntry, m.ready, _k, airborne);
            } else {
              // 重心先移，肩和手随后加速，第一帧有效判定恰好到接触姿态。
              var _k2 = Math.pow((t - load) / (1 - load), 2);
              this.weaponAngle = ready + (contact - ready) * _k2;
              this.blend(m.ready, m.contact, _k2, airborne, true);
            }
            return;
          }
          if (f.attackPhase === AttackPhase.Recovery) {
            var _t = Math.min(1, Math.max(0, (1 - f.attackTimer / f.recoveryDuration - .12) / .88));
            var _k3 = _t * _t * (3 - 2 * _t);
            this.weaponAngle = follow + (24 - follow) * _k3;
            this.blend(m.follow, inkRest, _k3, airborne);
            return;
          }
          if (isFlurry) {
            // 两针轮流送出。换手提前半个节拍开始，每段命中的第一帧正好伸直。
            var pulse = f.skillProgress * f.activeSkill.hits;
            var index = Math.floor(pulse + 1e-6);
            var high = index % 2 === 1;
            var next = index + 1 < f.activeSkill.hits;
            var _k4 = next ? Math.max(0, (pulse - index - .26) / .74) : 0;
            this.weaponAngle = 0;
            this.blend(high ? alternateJab : lowJab, high ? lowJab : alternateJab, _k4, airborne);
            return;
          }
          var k = this.followProgress(f);
          this.weaponAngle = contact + (follow - contact) * k;
          this.blend(m.contact, m.follow, k, airborne);
        };
        _proto.followProgress = function followProgress(f) {
          var t = f.activeSkill ? f.skillProgress : Math.max(0, 1 - f.attackTimer / ATTACK_ACTIVE);
          return 1 - Math.pow(1 - t, 2);
        };
        _proto.drawWalk = function drawWalk(dx, dt, walking) {
          if (this.walkWeight === 0) this.walkPhase = 0.10;else if (this.previousFacing !== this.facing) this.walkPhase = STANCE - this.walkPhase;
          this.previousFacing = this.facing;
          this.walkWeight = walking ? Math.min(1, this.walkWeight + dt / 0.075) : Math.max(0, this.walkWeight - dt / 0.10);
          this.walkPhase = ((this.walkPhase + dx * this.facing / STRIDE) % 1 + 1) % 1;
          var phase = this.walkPhase;
          var bounce = -Math.cos(2 * TAU * (phase - 0.055));
          var p = this.gait;
          p.hip.x = 0;
          p.hip.y = 69 + 3 * bounce;
          p.neck.x = 4;
          p.neck.y = 114 + 2.4 * bounce;
          p.headCenter.x = 6;
          p.headCenter.y = 135 + 1.8 * bounce;
          walkLeg(p.hip, p.frontKnee, p.frontFoot, phase);
          walkLeg(p.hip, p.backKnee, p.backFoot, (phase + 0.5) % 1);
          var swing = Math.cos(TAU * (phase - 0.03));
          walkArm(p.neck, p.frontElbow, p.frontHand, -swing);
          walkArm(p.neck, p.backElbow, p.backHand, swing);
          this.blend(this.inkHero ? inkRest : eraserRest, p, this.walkWeight);
        };
        _proto.blend = function blend(a, b, t, aerialStrike, stepping) {
          if (aerialStrike === void 0) {
            aerialStrike = false;
          }
          if (stepping === void 0) {
            stepping = false;
          }
          t = Math.max(0, Math.min(1, t));
          for (var _iterator3 = _createForOfIteratorHelperLoose(joints), _step3; !(_step3 = _iterator3()).done;) {
            var _k5 = _step3.value;
            var leads = _k5 === 'hip' || _k5 === 'frontFoot' || _k5 === 'frontKnee' || _k5 === 'backKnee';
            var weight = stepping && leads ? Math.min(1, t * 1.32) : t;
            this.blended[_k5].x = a[_k5].x + (b[_k5].x - a[_k5].x) * weight;
            this.blended[_k5].y = a[_k5].y + (b[_k5].y - a[_k5].y) * weight;
          }
          if (aerialStrike) {
            var extension = Math.max(0, Math.min(1, -this.fighter.vy / JUMP_SPEED));
            for (var _i = 0, _airLegs = airLegs; _i < _airLegs.length; _i++) {
              var k = _airLegs[_i];
              this.blended[k].x = tuck[k].x + (fall[k].x - tuck[k].x) * extension;
              this.blended[k].y = tuck[k].y + (fall[k].y - tuck[k].y) * extension;
            }
          }
          this.pose = this.blended;
          this.redraw();
        }

        /** 把数据层的朝向同步到画面：scale.x = -1 即为水平镜像 */;
        _proto.applyFacing = function applyFacing() {
          var _this$fighter;
          var sign = this.facing >= 0 ? 1 : -1;
          var size = ((_this$fighter = this.fighter) == null ? void 0 : _this$fighter.enemyKind) === 'boss' ? 1.60 : 1;
          this.node.setScale(sign * size, size, 1);
        }

        /** 切换姿态并重绘（第四步攻击动画、第六步受击反馈都调用它） */;
        _proto.setPose = function setPose(pose) {
          var _this$fighter2;
          if (this.pose === pose && !((_this$fighter2 = this.fighter) != null && _this$fighter2.castingInk)) return;
          this.pose = pose;
          this.redraw();
        };
        _proto.redraw = function redraw() {
          var _this$fighter3, _this$fighter4, _this$fighter5, _this$fighter6, _this$fighter7, _this$fighter8;
          var g = this.getComponent(Graphics);
          if (!g) {
            console.error('[FighterView] 节点缺少 Graphics 组件，无法绘制火柴人');
            return;
          }
          var p = this.pose;
          g.clear();
          if ((_this$fighter3 = this.fighter) != null && _this$fighter3.castingInk) this.drawInkWave(g, this.fighter);
          if (this.inkHero) {
            this.drawInkHero(g, p);
            var f = this.fighter;
            if (f && f.weapon >= 0 && !f.castingInk) {
              var hand = p.frontHand;
              if (f.activeSkill && f.weapon === 1 && f.isHitboxActive) {
                // 圆规分成两针，当前伸出的那只手留下短促平行墨痕。
                var lead = p.frontHand.x >= p.backHand.x ? p.frontHand : p.backHand;
                this.drawStroke(g, f, lead);
                for (var _i2 = 0, _arr = [p.frontHand, p.backHand]; _i2 < _arr.length; _i2++) {
                  var wrist = _arr[_i2];
                  this.section(g, wrist, {
                    x: wrist.x + 31,
                    y: wrist.y
                  }, 2.6, .14, ink);
                  this.section(g, wrist, {
                    x: wrist.x + 5,
                    y: wrist.y
                  }, 2.8, 2.6, cinnabar);
                }
              } else {
                if (f.isHitboxActive || f.attackPhase === AttackPhase.Recovery) this.drawStroke(g, f, hand);
                if (f.weapon === 3 && f.attackPhase !== AttackPhase.None && motionFor(f).stroke !== 'rise') this.section(g, p.backHand, hand, 1.9, 2, ink);
                if (f.weapon === 0 && f.attackPhase === AttackPhase.Windup && motionFor(f).stroke === 'level') {
                  // 横斩绕竖轴转身，刀身在侧视图中先缩短再向另一侧展开。
                  var t = 1 - f.attackTimer / f.windupDuration;
                  var span = t < .45 ? 50 * Math.cos(Math.PI * t / .45) : -50 * Math.cos(Math.PI * Math.max(0, t - .62) / .38);
                  this.section(g, hand, {
                    x: hand.x + span,
                    y: hand.y
                  }, 3.4, .15, ink);
                  this.section(g, {
                    x: hand.x,
                    y: hand.y - 5
                  }, {
                    x: hand.x,
                    y: hand.y + 5
                  }, 1.2, 1.2, cinnabar);
                } else drawWeapon(g, f.weapon, hand.x, hand.y, f.isHitboxActive, this.weaponAngle);
              }
            }
          } else if (((_this$fighter4 = this.fighter) == null ? void 0 : _this$fighter4.enemyKind) === 'archer' && this.fighter.isAlive) {
            var _f = this.fighter;
            drawPencilArcher(g, _f.attackPhase === AttackPhase.Windup ? 1 - _f.attackTimer / _f.windupDuration : 0, _f.state === FighterState.Move ? Math.sin(this.walkPhase * TAU) : 0);
          } else drawEraser(g, p, ((_this$fighter5 = this.fighter) == null ? void 0 : _this$fighter5.attackPhase) === AttackPhase.Windup, this.isFlashing, this.fighter != null && !this.fighter.isAlive, ((_this$fighter6 = this.fighter) == null ? void 0 : _this$fighter6.enemyKind) === 'boss');
          if (this.inkHero || (_this$fighter7 = this.fighter) != null && _this$fighter7.isAlive) this.drawImpact(g);
          if ((_this$fighter8 = this.fighter) != null && _this$fighter8.charging && this.fighter.attackPhase === AttackPhase.Windup) {
            g.strokeColor = cinnabar;
            g.lineWidth = 1.8;
            for (var x = 29; x < 207; x += 15) {
              g.moveTo(x, 3);
              g.lineTo(x + 8, 3);
              g.stroke();
            }
          }
        };
        _proto.drawStroke = function drawStroke(g, f, hand) {
          var m = motionFor(f),
            fading = f.attackPhase === AttackPhase.Recovery;
          var alpha = fading ? Math.max(0, 1 - (f.recoveryDuration - f.attackTimer) / .085) : 1;
          if (alpha <= 0) return;
          var t = fading ? 1 : this.followProgress(f);
          var black = new Color(32, 40, 37, Math.round(163 * alpha));
          var red = new Color(184, 53, 40, Math.round(196 * alpha));
          var length = [50, 31, 97, 40][f.weapon] || 48;
          var angle = this.weaponAngle * Math.PI / 180;
          var x = hand.x + length * Math.cos(angle),
            y = hand.y + length * Math.sin(angle);
          if (m.stroke === 'point') {
            var tip = f.activeSkill ? f.activeSkill.front : x + 10;
            this.section(g, {
              x: hand.x - 15,
              y: y + 2
            }, {
              x: tip,
              y: y
            }, 2.1, .1, black);
            this.section(g, {
              x: hand.x - 2,
              y: y - 6
            }, {
              x: tip - 8,
              y: y - 6
            }, 1.2, .1, red);
            if (f.activeSkill && f.weapon === 0) this.section(g, {
              x: -105,
              y: 43
            }, {
              x: -18,
              y: 40
            }, .1, 2, black);
            return;
          }
          if (m.stroke === 'level') {
            var _f$activeSkill$front, _f$activeSkill;
            // 横向笔触在刃尖处收锋。毛笔拖出的外沿比剑更宽。
            var wide = f.weapon === 2,
              end = (_f$activeSkill$front = (_f$activeSkill = f.activeSkill) == null ? void 0 : _f$activeSkill.front) != null ? _f$activeSkill$front : x + 4;
            var base = wide ? 8 : -24,
              bow = wide ? 29 : 17;
            g.fillColor = black;
            g.moveTo(base, y + 3);
            g.bezierCurveTo(45, y + bow, end - 29, y + bow, end, y);
            g.bezierCurveTo(end - 42, y + bow * .49, 50, y + bow * .73, base, y + 3);
            g.close();
            g.fill();
            g.strokeColor = red;
            g.lineWidth = 1.5;
            g.moveTo(end * .46, y + bow + 2);
            g.bezierCurveTo(end * .68, y + bow + 3, end * .9, y + bow * .76, end - 5, y + 5);
            g.stroke();
            return;
          }
          // 斜劈与上挑按真实手位和刃尖方向回采，朝左时由角色节点整体镜像。
          var last = 1 + t,
            first = .41 + t * .27;
          g.fillColor = black;
          // 一次填充整道渐细的笔迹，避免多个半透明线段相接时出现深色圆点。
          for (var i = 0; i <= 36; i++) {
            var u = i <= 18 ? i / 18 : (36 - i) / 18,
              phase = first + (last - first) * u;
            var after = phase >= 1,
              k = after ? phase - 1 : phase;
            var a = (after ? m.contact : m.ready).frontHand;
            var b = (after ? m.follow : m.contact).frontHand;
            var index = after ? 1 : 0;
            var rad = (m.angles[index] + (m.angles[index + 1] - m.angles[index]) * k) * Math.PI / 180;
            var width = (f.weapon === 3 ? 6.5 : 4) * Math.sin(Math.PI * u);
            var tx = a.x + (b.x - a.x) * k + length * Math.cos(rad) + (i <= 18 ? width : -width);
            var ty = a.y + (b.y - a.y) * k + length * Math.sin(rad);
            if (!i) g.moveTo(tx, ty);else g.lineTo(tx, ty);
          }
          g.close();
          g.fill();
          if (m.stroke === 'seal') {
            var _width = 102 * (.32 + .68 * t),
              h = 5 + t * 13;
            g.strokeColor = red;
            g.lineWidth = 2.6;
            g.rect(86, 1, 28, 10);
            g.stroke();
            g.moveTo(93, 4);
            g.lineTo(106, 4);
            g.lineTo(106, 8);
            g.stroke();
            g.strokeColor = black;
            g.lineWidth = 2;
            g.moveTo(52 - _width, 6);
            g.bezierCurveTo(52 - _width, 6 + h, 52 + _width, 6 + h, 52 + _width, 6);
            g.bezierCurveTo(52 + _width, 6 - h, 52 - _width, 6 - h, 52 - _width, 6);
            g.stroke();
          }
        };
        _proto.drawInkWave = function drawInkWave(g, f) {
          var fading = f.attackPhase === AttackPhase.Recovery;
          var radius = fading ? INK_RADIUS : f.inkRadius;
          if (!radius) return;
          var alpha = fading ? f.attackTimer / f.recoveryDuration : 1;
          // 两道错开的断笔，共用判定使用的椭圆半径。
          for (var band = 0; band < 2; band++) {
            var r = radius * (1 - band * 0.10);
            g.strokeColor = new Color(43, 55, 50, Math.round((155 - band * 85) * alpha));
            g.lineWidth = (band ? 1.5 : 3.2) * alpha + 0.4;
            for (var arc = 0; arc < 3; arc++) {
              for (var i = 0; i <= 16; i++) {
                var angle = arc * TAU / 3 + band * 0.47 + i / 16 * (TAU / 3 - 0.18);
                var grain = r * (1 + 0.012 * Math.sin(7 * angle));
                var x = Math.cos(angle) * grain;
                var y = INK_CENTER_Y + Math.sin(angle) * grain * INK_HEIGHT_RATIO;
                if (i === 0) g.moveTo(x, y);else g.lineTo(x, y);
              }
              g.stroke();
            }
          }
        };
        _proto.drawInkHero = function drawInkHero(g, p) {
          var color = this.isFlashing ? Color.WHITE : ink;
          if (p === dodge) {
            this.section(g, {
              x: -61,
              y: 75
            }, {
              x: -20,
              y: 81
            }, .6, 1.6, dodgeInk);
            this.section(g, {
              x: -76,
              y: 55
            }, {
              x: -28,
              y: 60
            }, .5, 1.4, dodgeInk);
            this.section(g, {
              x: -65,
              y: 40
            }, {
              x: -38,
              y: 43
            }, .4, 1.0, dodgeInk);
          }
          var head = p.headCenter,
            r = p.headRadius,
            neck = p.neck,
            hip = p.hip;
          var radius = 2; // 1280 × 720 设计画布上的 4 px 墨线
          for (var _i3 = 0, _arr2 = [[hip, p.backKnee, p.backFoot], [hip, p.frontKnee, p.frontFoot], [neck, p.backElbow, p.backHand], [neck, p.frontElbow, p.frontHand]]; _i3 < _arr2.length; _i3++) {
            var _arr2$_i = _arr2[_i3],
              root = _arr2$_i[0],
              joint = _arr2$_i[1],
              end = _arr2$_i[2];
            this.section(g, root, joint, radius, radius, color);
            this.section(g, joint, end, radius, radius, color);
          }
          var dx = neck.x - head.x,
            dy = neck.y - head.y;
          var distance = Math.max(1, Math.hypot(dx, dy));
          this.section(g, hip, neck, radius, radius, color);
          this.section(g, neck, {
            x: head.x + dx * r / distance,
            y: head.y + dy * r / distance
          }, radius, radius, color);
          this.drawScarf(g, p, color);
          // Draw only the circumference: the centre shows the actual stage or cover beneath.
          g.strokeColor = color;
          g.lineWidth = 4;
          g.circle(head.x, head.y, r);
          g.stroke();
          var x = head.x,
            y = head.y + 6;
          // A low woven brim follows the skull, including during recoil and landing.
          g.fillColor = new Color(156, 132, 93);
          g.moveTo(x - 36, y + 2);
          g.lineTo(x - 3, y + 26);
          g.lineTo(x + 37, y - 1);
          g.bezierCurveTo(x + 21, y - 6, x - 22, y - 5, x - 36, y + 2);
          g.close();
          g.fill();
          g.strokeColor = color;
          g.lineWidth = 2;
          g.moveTo(x - 36, y + 2);
          g.lineTo(x - 3, y + 26);
          g.lineTo(x + 37, y - 1);
          g.bezierCurveTo(x + 21, y - 6, x - 22, y - 5, x - 36, y + 2);
          g.stroke();
          g.strokeColor = new Color(103, 83, 58);
          g.lineWidth = 1;
          for (var _i4 = 0, _arr3 = [-23, -10, 7, 22]; _i4 < _arr3.length; _i4++) {
            var rib = _arr3[_i4];
            g.moveTo(x - 3, y + 23);
            g.lineTo(x + rib, y + 1);
            g.stroke();
          }
        };
        _proto.drawScarf = function drawScarf(g, p, color) {
          var _this$fighter$vy, _this$fighter9;
          var x = p.neck.x,
            y = p.headCenter.y - p.headRadius - 4;
          var sway = this.walkWeight * Math.sin(TAU * this.walkPhase);
          var air = Math.max(-1, Math.min(1, ((_this$fighter$vy = (_this$fighter9 = this.fighter) == null ? void 0 : _this$fighter9.vy) != null ? _this$fighter$vy : 0) / 450));
          var lean = Math.max(-1, Math.min(1, (p.neck.x - p.hip.x) / 14));
          var tipX = x - 52 - 6 * this.walkWeight - 5 * lean;
          var tipY = y + 2 + 7 * sway - 12 * air + 5 * lean;
          g.fillColor = color;
          g.moveTo(x + 2, y + 2);
          g.bezierCurveTo(x - 14, y + 6, x - 32, tipY + 7, tipX, tipY + 3);
          g.lineTo(tipX - 2, tipY - 3);
          g.lineTo(tipX + 13, tipY - 12);
          g.bezierCurveTo(x - 25, y - 5, x - 14, y - 3, x + 2, y - 5);
          g.close();
          g.fill();
          this.section(g, {
            x: x - 5,
            y: y - 1
          }, {
            x: x + 7,
            y: y - 1
          }, 4, 4, color);
          g.fillColor = cinnabar;
          g.moveTo(tipX - 9, tipY + 6);
          g.lineTo(tipX + 1, tipY + 3);
          g.lineTo(tipX - 1, tipY - 6);
          g.lineTo(tipX - 11, tipY - 3);
          g.close();
          g.fill();
        };
        _proto.drawImpact = function drawImpact(g) {
          if (this.fighter && this.fighter.hitFlash > 0) {
            var f = this.fighter;
            var progress = 1 - f.hitFlash / HIT_FLASH_TIME;
            var x = f.impactX * (this.facing >= 0 ? 1 : -1);
            var y = f.impactY;
            if (f.criticalImpact) {
              g.fillColor = cinnabar;
              g.moveTo(x - 32, y - 27);
              g.lineTo(x - 4, y + 5);
              g.lineTo(x + 35, y + 31);
              g.lineTo(x + 4, y - 2);
              g.close();
              g.fill();
            }
            g.lineWidth = 3;
            g.strokeColor = new Color(226, 125, 32, Math.round(255 * (1 - progress)));
            for (var i = 0; i < 7; i++) {
              var angle = i * Math.PI * 2 / 7 + 0.22;
              var inner = 5 + progress * 21;
              var outer = inner + (i % 2 ? 8 : 15) * (1 - progress);
              g.moveTo(x + Math.cos(angle) * inner, y + Math.sin(angle) * inner);
              g.lineTo(x + Math.cos(angle) * outer, y + Math.sin(angle) * outer);
              g.stroke();
            }
          }
        }

        // 两端半径独立的圆头轮廓。相邻两段在同一关节重叠，弯曲时仍然连续。
        ;

        _proto.section = function section(g, a, b, ra, rb, color) {
          var dx = b.x - a.x,
            dy = b.y - a.y;
          var length = Math.hypot(dx, dy);
          if (length < 0.01) return;
          var tx = dx / length,
            ty = dy / length;
          var ax = -ty * ra,
            ay = tx * ra,
            bx = -ty * rb,
            by = tx * rb;
          var end = 4 * rb / 3,
            start = 4 * ra / 3;
          g.fillColor = color;
          g.moveTo(a.x + ax, a.y + ay);
          g.lineTo(b.x + bx, b.y + by);
          g.bezierCurveTo(b.x + bx + tx * end, b.y + by + ty * end, b.x - bx + tx * end, b.y - by + ty * end, b.x - bx, b.y - by);
          g.lineTo(a.x - ax, a.y - ay);
          g.bezierCurveTo(a.x - ax - tx * start, a.y - ay - ty * start, a.x + ax - tx * start, a.y + ay - ty * start, a.x + ax, a.y + ay);
          g.close();
          g.fill();
        };
        _createClass(FighterView, [{
          key: "inkHero",
          get: function get() {
            var _this$fighter$isPlaye, _this$fighter10, _this$node$parent2;
            return (_this$fighter$isPlaye = (_this$fighter10 = this.fighter) == null ? void 0 : _this$fighter10.isPlayer) != null ? _this$fighter$isPlaye : ((_this$node$parent2 = this.node.parent) == null ? void 0 : _this$node$parent2.name) === 'Player';
          }
        }]);
        return FighterView;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "facing", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _class2)) || _class) || _class) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/InkLandscape.ts", ['cc'], function (exports) {
  var cclegacy, Color;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      Color = module.Color;
    }],
    execute: function () {
      exports({
        bamboo: bamboo,
        brushPanel: brushPanel,
        mountainRange: mountainRange,
        paintSky: paintSky,
        paintSun: paintSun,
        pavilion: pavilion,
        shape: shape,
        waterside: waterside
      });
      cclegacy._RF.push({}, "7ab851P6LxFO7IOoD3JLMsR", "InkLandscape", undefined);
      var ricePaper = exports('ricePaper', new Color(245, 240, 225));
      var lampblack = exports('lampblack', new Color(40, 48, 45));
      var cinnabar = exports('cinnabar', new Color(163, 55, 43));
      var celadon = exports('celadon', new Color(126, 157, 138));
      var brushFont = exports('brushFont', 'KaiTi, STKaiti, Kaiti SC, serif');
      var lightRock = new Color(207, 212, 195);
      var darkRock = new Color(155, 170, 155);
      var paleLine = new Color(178, 190, 170);
      var dryLine = new Color(111, 137, 121);
      var water = new Color(194, 201, 183);
      function noise(n) {
        var f = Math.sin(n * 127.1 + 31.4) * 43758.5453;
        return f - Math.floor(f);
      }
      function shape(g, color, points) {
        g.fillColor = color;
        g.moveTo(points[0], points[1]);
        for (var i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
        g.close();
        g.fill();
      }
      function stroke(g, c, w, points) {
        g.strokeColor = c;
        g.lineWidth = w;
        g.moveTo(points[0], points[1]);
        for (var i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
        g.stroke();
      }

      // Ragged edges and two short dry-brush streaks; the hit area remains rectangular.
      function brushPanel(g, w, h, c) {
        var x = w / 2,
          y = h / 2,
          tip = Math.min(8, w * .07);
        shape(g, c, [-x + tip, y - 1, -x * .32, y + 1, x * .48, y - 1, x - 2, y, x - tip, y - 3, x, y - 4, x - 2, -y + 5, x - tip, -y + 3, x - 3, -y, -x * .51, -y + 1, -x + 1, -y + 3, -x + tip, -y + 6, -x, -y + 7]);
        stroke(g, c, 1, [-x + tip, y + 3, -x * .2, y + 3]);
        stroke(g, c, 1, [x * .48, -y - 2, x - 3, -y - 1]);
      }
      function paintSky(g, halfW, halfH, seed) {
        g.fillColor = ricePaper;
        g.rect(-halfW, -halfH, halfW * 2, halfH * 2);
        g.fill();
        var fibre = new Color(218, 210, 189);
        for (var i = 0; i < 90; i++) {
          var x = (noise(seed + 2 * i) - .5) * halfW * 2,
            y = (noise(seed + 2 * i + 1) - .5) * halfH * 2;
          stroke(g, fibre, .65, [x, y, x + 2 + noise(i) * 10, y + .4]);
        }
      }
      function paintSun(g, x, y, r) {
        g.fillColor = new Color(199, 105, 81);
        g.circle(x, y, r);
        g.fill();
        for (var i = 0; i < 5; i++) {
          var yy = y - r * .82 + i * 1.8;
          var chord = Math.sqrt(Math.max(0, r * r - Math.pow(yy - y, 2)));
          stroke(g, ricePaper, .9, [x - chord, yy, x + chord * (.35 + noise(i) * .6), yy + .4]);
        }
        for (var _i = 0; _i < 4; _i++) {
          var bx = x - r - 38 - _i * 15,
            by = y + 6 + 14 * Math.sin(_i * .9);
          stroke(g, dryLine, 1.2, [bx - 5, by + 2, bx, by, bx + 4, by + 4]);
        }
      }
      function mountain(g, x, base, w, h, seed, far) {
        var fill = far ? lightRock : darkRock,
          texture = far ? paleLine : dryLine;
        var peak = .41 + noise(seed + 3) * .23;
        var ridge = function ridge(u) {
          var side = u < peak ? u / peak : (1 - u) / (1 - peak);
          var broad = Math.min(1, Math.max(0, side));
          var detail = .09 * Math.sin(26 * u + seed) + .045 * Math.sin(67 * u + seed) + .025 * noise(Math.round(u * 90) + seed);
          return base + h * Math.max(0, Math.pow(broad, .82) + Math.sin(Math.PI * u) * detail);
        };
        var silhouette = [x, base];
        for (var i = 0; i <= 64; i++) {
          var u = i / 64;
          silhouette.push(x + w * u, ridge(u));
        }
        silhouette.push(x + w * .8, base - 2, x + w * .65, base + 2, x + w * .34, base - 3);
        shape(g, fill, silhouette);
        // Short descending strokes break up the flat silhouette like dry ink on paper.
        for (var _i2 = 0; _i2 < (far ? 14 : 34); _i2++) {
          var _u = .09 + noise(seed + _i2 * 2) * .82,
            top = ridge(_u) - 3;
          var depth = (top - base) * (.18 + .65 * noise(seed + _i2 * 3 + 29));
          var bx = x + w * _u,
            bend = (_u < peak ? -1 : 1) * (4 + depth * .23);
          shape(g, texture, [bx, top, bx + bend * .4, top - depth * .38, bx + bend, top - depth, bx + bend * .32 + 1.4, top - depth * .42, bx + 1.5, top - 2]);
        }
        // Overlapping diluted washes fade the foot of each peak into paper. The
        // uneven top edge follows the rock face rather than laying horizontal bands.
        for (var pass = 0; pass < 6; pass++) {
          var opacity = far ? 27 : 35;
          var wash = new Color(ricePaper.r, ricePaper.g, ricePaper.b, opacity);
          var edge = [];
          for (var _i3 = 0; _i3 <= 40; _i3++) {
            var _u2 = _i3 / 40;
            var ratio = .81 - pass * .13 + .045 * Math.sin(18 * _u2 + seed + pass * .45);
            edge.push(x + _u2 * w, base + (ridge(_u2) - base) * ratio);
          }
          edge.push(x + w * .81, base - 1, x + w * .34, base - 2, x, base);
          shape(g, wash, edge);
        }
        for (var _i4 = 0; _i4 < 5; _i4++) {
          var _bx = x + w * (.13 + .12 * _i4),
            y = base + 2 + noise(_i4 + seed) * 6;
          stroke(g, ricePaper, 1.3, [_bx, y, _bx + w * .11, y + .5]);
        }
      }
      function mountainRange(g, span, base, seed, far) {
        var spacing = far ? 340 : 460;
        for (var i = -Math.ceil(span / spacing) - 1; i <= Math.ceil(span / spacing); i++) {
          var s = seed + i * 13,
            w = spacing * (1.12 + noise(s) * .35);
          mountain(g, i * spacing + noise(s + 1) * 62, base + (noise(s + 4) - .5) * 25, w, (far ? 125 : 140) + noise(s + 6) * (far ? 100 : 150), s, far);
        }
      }
      function pavilion(g, x, y, s) {
        var c = new Color(82, 101, 91);
        var line = function line(w) {
          for (var _len = arguments.length, pts = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
            pts[_key - 1] = arguments[_key];
          }
          return stroke(g, c, w * s, pts.map(function (v, i) {
            return v * s + (i % 2 ? y : x);
          }));
        };
        line(3, -21, 0, 21, 0);
        line(2.3, -15, 0, -15, 19);
        line(2.3, 15, 0, 15, 19);
        line(1.4, -19, 5, 19, 5);
        line(1, -7, 0, -7, 5);
        line(1, 7, 0, 7, 5);
        shape(g, c, [-29, 22, -20, 22, -8, 29, -1, 38, 2, 38, 8, 29, 21, 22, 30, 23, 24, 18, -24, 18].map(function (v, i) {
          return v * s + (i % 2 ? y : x);
        }));
        line(1.4, 0, 36, 0, 42);
      }
      function waterside(g, span, base, seed) {
        for (var i = -Math.ceil(span / 190); i <= Math.ceil(span / 190); i++) {
          for (var j = 0; j < 4; j++) {
            var k = i * 11 + j + seed,
              x = i * 190 + noise(k) * 134,
              y = base + noise(k + 6) * 50;
            stroke(g, water, 1, [x, y, x + 17 + noise(k + 9) * 65, y + .6]);
          }
        }
      }

      /** Sparse, pointed bamboo leaves are kept at the edges of the combat area. */
      function bamboo(g, x, y, size, side) {
        var tr = function tr(v, i) {
          return i % 2 ? y + v * size : x + side * v * size;
        };
        var c = new Color(87, 108, 92);
        var branch = function branch(w) {
          for (var _len2 = arguments.length, pts = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
            pts[_key2 - 1] = arguments[_key2];
          }
          return stroke(g, c, w * size, pts.map(tr));
        };
        branch(2.8, 0, 0, 12, 46, 28, 90, 51, 143, 76, 181);
        for (var i = 0; i < 5; i++) {
          var bx = i * 10 + 9,
            by = 36 + i * 25,
            dir = i % 2 ? 1 : -1;
          branch(1.4, bx, by, bx + dir * 12, by + 13, bx + dir * 37, by + 24);
          for (var j = 0; j < 5; j++) {
            var px = bx + dir * (8 + j * 5.1),
              py = by + 9 + j * 3.1;
            var dx = dir * (12 + noise(j + i) * 15),
              dy = j % 2 ? -13 - noise(i) * 10 : 12 + noise(j) * 11;
            shape(g, c, [px, py, px + dx * .55 - 1.8, py + dy * .36 + 2.2, px + dx, py + dy, px + dx * .46 + 2, py + dy * .29 - 1.3].map(tr));
          }
        }
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/main", ['./ArenaView.ts', './EnemyArt.ts', './FighterView.ts', './PlayerController.ts', './CampaignDesk.ts', './ChapterOne.ts', './CombatSystem.ts', './DuelConstants.ts', './DuelHome.ts', './DuelUI.ts', './Fighter.ts', './InkLandscape.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/PlayerController.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './DuelConstants.ts', './Fighter.ts', './FighterView.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, Node, input, Input, KeyCode, Component, GROUND_Y, FIXED_DT, MAX_CATCH_UP_STEPS, DODGE_DURATION, DODGE_COOLDOWN, MOVE_SPEED, DODGE_SPEED, FACING_RIGHT, FACING_LEFT, JUMP_SPEED, FALL_GRAVITY, RISE_GRAVITY, MAX_FALL_SPEED, ATTACK_ACTIVE, HITSTUN_DECEL, JUMP_BUFFER, COYOTE_TIME, ARENA_LEFT, FIGHTER_HALF_WIDTH, ARENA_RIGHT, GROUND_ACCEL, GROUND_FRICTION, AIR_ACCEL, Fighter, AttackPhase, FighterState, FighterView;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      input = module.input;
      Input = module.Input;
      KeyCode = module.KeyCode;
      Component = module.Component;
    }, function (module) {
      GROUND_Y = module.GROUND_Y;
      FIXED_DT = module.FIXED_DT;
      MAX_CATCH_UP_STEPS = module.MAX_CATCH_UP_STEPS;
      DODGE_DURATION = module.DODGE_DURATION;
      DODGE_COOLDOWN = module.DODGE_COOLDOWN;
      MOVE_SPEED = module.MOVE_SPEED;
      DODGE_SPEED = module.DODGE_SPEED;
      FACING_RIGHT = module.FACING_RIGHT;
      FACING_LEFT = module.FACING_LEFT;
      JUMP_SPEED = module.JUMP_SPEED;
      FALL_GRAVITY = module.FALL_GRAVITY;
      RISE_GRAVITY = module.RISE_GRAVITY;
      MAX_FALL_SPEED = module.MAX_FALL_SPEED;
      ATTACK_ACTIVE = module.ATTACK_ACTIVE;
      HITSTUN_DECEL = module.HITSTUN_DECEL;
      JUMP_BUFFER = module.JUMP_BUFFER;
      COYOTE_TIME = module.COYOTE_TIME;
      ARENA_LEFT = module.ARENA_LEFT;
      FIGHTER_HALF_WIDTH = module.FIGHTER_HALF_WIDTH;
      ARENA_RIGHT = module.ARENA_RIGHT;
      GROUND_ACCEL = module.GROUND_ACCEL;
      GROUND_FRICTION = module.GROUND_FRICTION;
      AIR_ACCEL = module.AIR_ACCEL;
    }, function (module) {
      Fighter = module.Fighter;
      AttackPhase = module.AttackPhase;
      FighterState = module.FighterState;
    }, function (module) {
      FighterView = module.FighterView;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "e38211dRflPua/llW+//1l1", "PlayerController", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var NEVER = -999999;

      /** 把 current 以每次最多 maxDelta 的步进逼近 target（与帧率无关的线性趋近） */
      function moveTowards(current, target, maxDelta) {
        var diff = target - current;
        if (Math.abs(diff) <= maxDelta) {
          return target;
        }
        return current + Math.sign(diff) * maxDelta;
      }

      /**
       * 玩家输入 → 运动积分 → 写节点位置。
       * 所有物理都在固定 1/60s 的 step 里跑，所以 60Hz、120Hz、掉帧到 30Hz 的手感一致。
       *
       * 坐标约定：+y 向上。vy > 0 上升，vy < 0 下落，重力用减法施加。
       *
       * 约束（第四步 A 加入）：
       *   - 攻击三段期间不能移动、不能起跳；
       *   - 受击僵硬期间不能移动、不能出拳，被击退的速度按 HITSTUN_DECEL 衰减。
       */
      var PlayerController = exports('PlayerController', (_dec = ccclass('PlayerController'), _dec2 = property({
        type: Node,
        tooltip: '对手节点，用来决定默认朝向'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PlayerController, _Component);
        function PlayerController() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "opponent", _descriptor, _assertThisInitialized(_this));
          _this.opponents = [];
          _this.fighter = null;
          _this.view = null;
          _this.keys = new Set();
          _this.touchKeys = new Set();
          _this.airJumpUsed = false;
          _this.attackPressed = false;
          _this.dodgePressed = false;
          _this.skillPressed = false;
          _this.inkPressed = false;
          _this.tick = 0;
          _this.lastGroundTick = NEVER;
          _this.lastPressTick = NEVER;
          _this.grounded = true;
          _this.accumulator = 0;
          return _this;
        }
        var _proto = PlayerController.prototype;
        _proto.onLoad = function onLoad() {
          this.fighter = this.getComponent(Fighter);
          if (!this.fighter) {
            console.error('[PlayerController] 同一节点上没有 Fighter 组件，请先添加 Fighter');
          } else {
            // 告诉 CombatSystem：这个角色的位移由我负责，别直接改位置
            this.fighter.isControllerDriven = true;
          }
          this.view = this.node.getComponentInChildren(FighterView);
          if (this.view && this.fighter) {
            this.view.facing = this.fighter.facing;
            this.view.applyFacing();
          } else if (!this.view) {
            console.warn('[PlayerController] 没找到 FighterView，朝向不会反映到画面上');
          }
        };
        _proto.onEnable = function onEnable() {
          input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
          input.on(Input.EventType.KEY_UP, this.onKeyUp, this);
        };
        _proto.onDisable = function onDisable() {
          input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
          input.off(Input.EventType.KEY_UP, this.onKeyUp, this);
          this.keys.clear();
          this.touchKeys.clear();
          this.lastPressTick = NEVER;
          this.attackPressed = false;
          this.dodgePressed = false;
          this.skillPressed = false;
          this.inkPressed = false;
        };
        _proto.start = function start() {
          // 自我保护：脚底没贴在 GROUND_Y 上时给一句提示，比“莫名其妙飞走”好查
          if (Math.abs(this.node.position.y - GROUND_Y) > 1) {
            console.warn("[PlayerController] Player \u7684 Position.y = " + this.node.position.y.toFixed(1) + "\uFF0C" + ("\u5E94\u4E3A " + GROUND_Y + "\u3002\u8BF7\u68C0\u67E5\u5C42\u7EA7\u9762\u677F\u91CC\u7684 Position\u3002"));
          }
          this.faceOpponent();
        };
        _proto.update = function update(dt) {
          if (!this.fighter || !this.fighter.isAlive) {
            return;
          }

          // 卡顿/切后台回来时限制一次性补的时长，避免累加器雪崩
          this.accumulator += Math.min(dt, 0.1);
          var steps = 0;
          while (this.accumulator >= FIXED_DT && steps < MAX_CATCH_UP_STEPS) {
            this.accumulator -= FIXED_DT;
            steps++;
            this.step(FIXED_DT);
          }
          if (steps >= MAX_CATCH_UP_STEPS) {
            this.accumulator = 0;
          }
          this.syncState();
        }

        // ------------------------------------------------------------------ 固定步长
        ;

        _proto.step = function step(dt) {
          var fighter = this.fighter;
          if (fighter.movementStopTicks > 0) {
            fighter.movementStopTicks--;
            return;
          }
          this.tick++;
          fighter.momentumTicks = Math.max(0, fighter.momentumTicks - 1);
          if (fighter.dodgeTicks === 1) fighter.vx = 0;
          fighter.dodgeTicks = Math.max(0, fighter.dodgeTicks - 1);
          fighter.dodgeCooldownTicks = Math.max(0, fighter.dodgeCooldownTicks - 1);
          fighter.skillCooldownTicks = Math.max(0, fighter.skillCooldownTicks - 1);

          // 1. 地面状态（读上一步结算后的位置）
          var pos = this.node.position;
          var onGround = pos.y <= GROUND_Y + 0.5 && fighter.vy <= 0;
          this.grounded = onGround;
          if (onGround) {
            this.lastGroundTick = this.tick;
            this.airJumpUsed = false;
          }
          var rawDir = Number(this.isHeld(KeyCode.KEY_D)) - Number(this.isHeld(KeyCode.KEY_A));
          if (this.dodgePressed && fighter.dodgeCooldownTicks === 0 && fighter.hitstun <= 0 && fighter.attackPhase === AttackPhase.None) {
            this.setFacing(rawDir || fighter.facing);
            fighter.dodgeTicks = Math.round(DODGE_DURATION / FIXED_DT);
            fighter.dodgeCooldownTicks = Math.round(DODGE_COOLDOWN * fighter.cooldownScale / FIXED_DT);
            this.lastPressTick = NEVER;
            fighter.breakCombo();
            this.attackPressed = false;
          }
          // 收招时同时预输入闪避和普攻，优先闪避。
          this.dodgePressed = this.dodgePressed && fighter.dodgeCooldownTicks === 0 && fighter.attackPhase === AttackPhase.Recovery && fighter.attackTimer <= 0.12;

          // 2. 出拳：受击僵硬和正在出拳时都不受理
          if (fighter.hitstun > 0 || fighter.dodgeTicks > 0) {
            this.attackPressed = false;
            this.skillPressed = false;
            this.inkPressed = false;
          } else if (this.inkPressed && fighter.startAttack(true) || this.skillPressed && fighter.startSkill()) {
            if (rawDir) this.setFacing(rawDir);else this.faceOpponent();
            this.inkPressed = false;
            this.skillPressed = false;
            this.attackPressed = false;
          } else if (this.attackPressed && fighter.startAttack()) {
            this.attackPressed = false;
            if (rawDir) this.setFacing(rawDir);else this.faceOpponent();
            fighter.rushStrike = fighter.momentumTicks > 0 && fighter.approachSpeed * fighter.facing >= MOVE_SPEED * 0.9;
            fighter.momentumTicks = 0;
          }
          if (fighter.attackPhase === AttackPhase.Windup && !fighter.castingInk && !fighter.activeSkill && !onGround && fighter.vy < -90) fighter.plungeStrike = true;
          var attacking = fighter.attackPhase !== AttackPhase.None;
          var buffer = fighter.attackPhase === AttackPhase.Recovery && fighter.attackTimer <= 0.14;
          this.inkPressed = this.inkPressed && fighter.ultimateCharge >= 100 && buffer;
          this.skillPressed = this.skillPressed && fighter.skillCooldownTicks === 0 && buffer;
          var stunned = fighter.hitstun > 0;
          if (fighter.dodgeTicks > 0) {
            fighter.vx = fighter.facing * DODGE_SPEED;
          } else if (stunned) {
            // 3a. 受击僵硬：不接受输入，只保留击退并逐渐停下
            fighter.hitstun = Math.max(0, fighter.hitstun - dt);
            fighter.vx = moveTowards(fighter.vx, 0, HITSTUN_DECEL * dt);
          } else {
            // 3b. 正常输入；出拳期间禁止移动（dir 强制为 0，靠摩擦停下）
            var dir = attacking ? 0 : rawDir;
            var target = dir * MOVE_SPEED;
            var accel = onGround ? dir !== 0 ? GROUND_ACCEL : GROUND_FRICTION : AIR_ACCEL;
            fighter.vx = moveTowards(fighter.vx, target, accel * dt);

            // 4. 朝向：有输入跟输入，没输入面对对手
            if (dir !== 0) {
              this.setFacing(dir > 0 ? FACING_RIGHT : FACING_LEFT);
            } else if (!attacking) {
              this.faceOpponent();
            }

            // 5. 跳跃：输入缓冲 + 土狼时间，两个都满足才起跳
            var bufferTicks = Math.max(1, Math.round(JUMP_BUFFER / dt));
            var coyoteTicks = Math.max(1, Math.round(COYOTE_TIME / dt));
            var wantsJump = this.tick - this.lastPressTick <= bufferTicks;
            var canJump = onGround || this.tick - this.lastGroundTick <= coyoteTicks;
            if (wantsJump && (canJump || !this.airJumpUsed) && !attacking) {
              this.airJumpUsed = !canJump;
              fighter.vy = canJump ? JUMP_SPEED : JUMP_SPEED * 0.85; // 正数 = 向上
              this.lastPressTick = NEVER;
              this.lastGroundTick = NEVER;
              this.grounded = false;
            }
          }
          if (fighter.activeSkill && fighter.weapon === 3 && !onGround) fighter.vy = Math.min(fighter.vy, -640);
          var g = fighter.vy < 0 ? FALL_GRAVITY : RISE_GRAVITY;
          fighter.vy = Math.max(fighter.vy - g * dt, -MAX_FALL_SPEED);

          // 8. 积分 + 边界 + 落地
          var x = pos.x + fighter.vx * dt;
          if (fighter.attackPhase === AttackPhase.Active && !fighter.castingInk) {
            var _fighter$activeSkill$, _fighter$activeSkill, _fighter$activeSkill$2, _fighter$activeSkill2;
            var stride = (_fighter$activeSkill$ = (_fighter$activeSkill = fighter.activeSkill) == null ? void 0 : _fighter$activeSkill.stride) != null ? _fighter$activeSkill$ : fighter.comboStage === 3 ? 23 : 14;
            var gap = this.nearestGap(fighter.facing) * fighter.facing;
            var distance = stride * dt / ((_fighter$activeSkill$2 = (_fighter$activeSkill2 = fighter.activeSkill) == null ? void 0 : _fighter$activeSkill2.active) != null ? _fighter$activeSkill$2 : ATTACK_ACTIVE);
            x += fighter.facing * Math.min(distance, Math.max(0, gap - 42));
          }
          var y = pos.y + fighter.vy * dt;
          var minX = ARENA_LEFT + FIGHTER_HALF_WIDTH;
          var maxX = ARENA_RIGHT - FIGHTER_HALF_WIDTH;
          if (x <= minX) {
            x = minX;
            if (fighter.vx < 0) {
              fighter.vx = 0;
            }
          }
          if (x >= maxX) {
            x = maxX;
            if (fighter.vx > 0) {
              fighter.vx = 0;
            }
          }
          if (y <= GROUND_Y) {
            y = GROUND_Y;
            fighter.vy = 0;
            this.grounded = true;
            this.lastGroundTick = this.tick;
            this.airJumpUsed = false;
          }
          if (!attacking && !stunned && (rawDir || fighter.dodgeTicks > 0)) {
            var speed = (x - pos.x) / dt;
            if (Math.abs(speed) >= MOVE_SPEED * .9) {
              fighter.approachSpeed = speed;
              fighter.momentumTicks = 7;
            } else if (speed === 0 || speed * fighter.approachSpeed < 0) fighter.momentumTicks = 0;
          }
          this.node.setPosition(x, y, pos.z);
        }

        // ------------------------------------------------------------------ 表现同步
        ;

        _proto.syncState = function syncState() {
          var fighter = this.fighter;
          if (fighter.dodgeTicks > 0) {
            fighter.state = FighterState.Dodge;
            return;
          }
          if (fighter.hitstun > 0) {
            fighter.state = FighterState.Hit;
            return;
          }
          if (fighter.attackPhase !== AttackPhase.None) {
            fighter.state = FighterState.Attack;
            return;
          }
          if (!this.grounded) {
            // vy > 0 上升，vy < 0 下落
            fighter.state = fighter.vy > 0 ? FighterState.Jump : FighterState.Fall;
          } else {
            fighter.state = Math.abs(fighter.vx) > 5 ? FighterState.Move : FighterState.Idle;
          }
        };
        _proto.setFacing = function setFacing(facing) {
          var fighter = this.fighter;
          if (fighter.facing === facing) {
            return;
          }
          fighter.facing = facing;
          if (this.view) {
            this.view.facing = facing;
            this.view.applyFacing();
          }
        }

        /** 返回带符号的水平间距。突进只检查前方，避免身后的敌人挡住脚步。 */;
        _proto.nearestGap = function nearestGap(direction) {
          var _this$opponent, _this$opponent$getCom;
          if (direction === void 0) {
            direction = 0;
          }
          var x = this.node.position.x;
          var gap = (direction || 1) * Infinity;
          for (var _iterator = _createForOfIteratorHelperLoose(this.opponents), _step; !(_step = _iterator()).done;) {
            var enemy = _step.value;
            if (!enemy.isAlive || !enemy.node.activeInHierarchy) continue;
            var _dx = enemy.node.position.x - x;
            if (direction * _dx < 0 || Math.abs(_dx) >= Math.abs(gap)) continue;
            gap = _dx;
          }
          // 兼容场景单独预览时仅在编辑器中配置的对手。
          if (!this.opponents.length && (_this$opponent = this.opponent) != null && _this$opponent.activeInHierarchy && (_this$opponent$getCom = this.opponent.getComponent(Fighter)) != null && _this$opponent$getCom.isAlive) {
            var dx = this.opponent.position.x - x;
            if (direction * dx >= 0) gap = dx;
          }
          return gap;
        };
        _proto.faceOpponent = function faceOpponent() {
          var dx = this.nearestGap();
          if (!this.fighter || !Number.isFinite(dx) || Math.abs(dx) < 1) {
            return;
          }
          this.setFacing(dx >= 0 ? FACING_RIGHT : FACING_LEFT);
        }

        // ------------------------------------------------------------------ 输入
        ;

        _proto.onKeyDown = function onKeyDown(event) {
          this.press(this.keys, event.keyCode);
        };
        _proto.onKeyUp = function onKeyUp(event) {
          this.release(this.keys, event.keyCode);
        };
        _proto.setTouchKey = function setTouchKey(key, held) {
          if (!this.enabledInHierarchy) return;
          if (held) this.press(this.touchKeys, key);else this.release(this.touchKeys, key);
        };
        _proto.isHeld = function isHeld(key) {
          return this.keys.has(key) || this.touchKeys.has(key);
        };
        _proto.press = function press(source, key) {
          if (key === KeyCode.KEY_L && !this.isHeld(key)) this.skillPressed = true;
          if (key === KeyCode.KEY_I && !this.isHeld(key)) this.inkPressed = true;
          if (key === KeyCode.KEY_K && !this.isHeld(key)) this.dodgePressed = true;
          if (key === KeyCode.KEY_J && !this.isHeld(key)) this.attackPressed = true;
          if (key === KeyCode.SPACE && !this.isHeld(key)) this.lastPressTick = this.tick;
          source.add(key);
        };
        _proto.release = function release(source, key) {
          source["delete"](key);
        };
        return PlayerController;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "opponent", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});