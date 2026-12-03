
    (function(){
      "use strict";
      var $ = function(s, c){ return (c||document).querySelector(s); };
      var $$ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };

      document.addEventListener("error", function(event){
        var image = event.target;
        if (!(image instanceof HTMLImageElement) || !image.classList.contains("card-image") || image.classList.contains("image-fallback")) return;
        image.classList.add("image-fallback");
        image.alt = "";
        image.src = "assets/ar-logo.webp";
      }, true);

      /* ---------------- data ---------------- */
      var APPAREL = ["S","M","L","XL","XXL"];
      var FOOTWEAR = ["UK 6","UK 7","UK 8","UK 9","UK 10","UK 11"];
      var PRODUCTS = [
        {id:"cricket-bats", name:"Cricket Bats", cats:["cricket"], img:"assets/products/f70e62ff3b9e2c93.webp", alt:"Cricket bat with a red hard ball resting on its face",
         cap:"Match and practice bats for hard ball cricket.",
         desc:"Bats for hard ball cricket, from match play to net practice. Tell us your level and the format you play, and the team will confirm which bats are in stock and the price for each."},
        {id:"sri-lankan-bats", name:"Sri Lankan Bats", cats:["cricket"], img:"assets/products/e0409c8025fb80b0.webp", alt:"Close-up of a cricket bat and red ball on the grass",
         cap:"Sri Lankan style bats for hard ball cricket.",
         desc:"Sri Lankan bats sourced for hard ball cricket. Enquire with your preferred weight and grade and AR Sports will confirm current availability and pricing."},
        {id:"rawal-kohti-bats", name:"Rawal Kohti Bats", cats:["cricket"], img:"assets/products/2a2761155db67266.webp", alt:"Batsman playing a shot during a cricket match",
         cap:"Rawal Kohti bats — a local favourite for hard ball cricket.",
         desc:"Rawal Kohti bats, popular with club players across the region for hard ball cricket. Send an enquiry to check the current range, weights and prices."},
        {id:"hard-bats", name:"Hard Bats", cats:["cricket"], img:"assets/products/99341c328f737806.webp", alt:"Batsman in whites playing a shot with a hard ball bat",
         cap:"Hard bats built for hard ball cricket.",
         desc:"Hard bats for hard ball cricket, for match play and serious practice. Tell us your level and preferred weight on enquiry and the team will confirm what's available."},
        {id:"cricket-balls", name:"Cricket Balls", cats:["cricket"], img:"assets/products/daf596e23ab634df.webp", alt:"Red leather cricket ball resting on the pitch",
         cap:"Hard balls for matches and practice sessions.",
         desc:"Hard cricket balls for matches and training. Available for individual purchase and in quantity for clubs and academies — ask for a quote on bulk orders."},
        {id:"gassi-balls", name:"Gassi Balls", cats:["cricket"], img:"assets/products/e61cfb8124438ff3.webp", alt:"Red cricket ball on the grass of a cricket field",
         cap:"Gassi balls for practice and tape-ball sessions.",
         desc:"Gassi balls for practice sessions and casual cricket. A ground essential for clubs and schools — enquire for single pieces or full boxes."},
        {id:"ar-sports-balls", name:"AR Sports Balls", cats:["cricket"], img:"assets/products/0697d14d117c94c7.webp", alt:"Red cricket ball on the pitch with a batsman in the background",
         cap:"AR Sports' own balls for matches and training.",
         desc:"AR Sports balls for match and practice use. Message the team for current stock, pack sizes and prices for individuals and clubs."},
        {id:"batting-pads", name:"Batting Pads", cats:["cricket"], img:"assets/products/4173ff3ed09d5379.webp", alt:"Pair of white cricket batting pads, front and back views", sizes:APPAREL,
         cap:"Protective batting pads for hard ball cricket.",
         desc:"Batting pads that protect without slowing you down at the crease. Sizes for junior and senior players — confirm your size on enquiry and the team will check stock."},
        {id:"cricket-gloves", name:"Cricket Gloves", cats:["cricket"], img:"assets/products/ff6bd0877d97972a.webp", alt:"Cricket batting gloves laid out with pads, helmet and bat", sizes:APPAREL,
         cap:"Batting gloves with a secure, comfortable grip.",
         desc:"Batting gloves for hard ball cricket, picked for grip and protection. Tell us your size and hand preference when you enquire."},
        {id:"cricket-helmets", name:"Cricket Helmets", cats:["cricket"], img:"assets/products/97c1a85126331c5a.webp", alt:"Blue cricket batting helmet with a protective face grille", sizes:APPAREL,
         cap:"Helmets with face grilles for match safety.",
         desc:"Cricket helmets with protective face grilles for match and practice safety. Sizes confirmed on enquiry — the team will help you pick the right fit."},
        {id:"safety-equipment", name:"Safety Equipment", cats:["cricket"], img:"assets/products/6d56496058d45fee.webp", alt:"Pair of white cricket thigh guards for batting protection", sizes:APPAREL,
         cap:"Thigh guards and protective gear for batsmen.",
         desc:"Safety equipment for hard ball cricket — thigh guards and protective gear that let you play your shots with confidence. Ask the team what protection is in stock."},
        {id:"cricket-shoes", name:"Cricket Shoes", cats:["cricket"], img:"assets/products/f12d51eb82d5eea1.webp", alt:"White and red cricket shoe with metal spikes", sizes:FOOTWEAR,
         cap:"Spiked cricket shoes for grip on the pitch.",
         desc:"Cricket shoes built for grip and long days in the field. Share your UK size on enquiry and the team will confirm which models are available."},
        {id:"hard-ball-kit", name:"Hard Ball Kit", cats:["cricket"], img:"assets/products/8627d71e9954ae20.webp", alt:"Open cricket kit bag filled with pads, gloves and a bat",
         cap:"The complete hard ball kit, bag included.",
         desc:"A complete hard ball kit with the essentials carried in one bag — ideal for players setting up for the season and clubs kitting out new members. Ask for the current kit contents and price."},
        {id:"cricket-shirts", name:"Cricket Shirts", cats:["cricket","sportswear"], img:"assets/products/0063d17b785897e3.webp", alt:"White and blue cricket shirt laid flat", sizes:APPAREL, custom:true,
         cap:"Cricket shirts for matches, practice and teams.",
         desc:"Cricket shirts for match day and practice, with custom team printing available. Order for yourself or kit out the whole side — sizes confirmed on enquiry."},
        {id:"custom-cricket-jerseys", name:"Custom Cricket Jerseys", cats:["teamwear","sportswear"], img:"assets/products/413baf9f5c04fc64.webp", alt:"Rail of colourful custom sports jerseys", sizes:APPAREL, custom:true,
         cap:"Your team's colours, crest, names and numbers.",
         desc:"Custom cricket jerseys printed with your team colours, logo, player names and numbers. Send your design through the Customize Your Kit form and the team will prepare it for you."},
        {id:"football-kits", name:"Football Kits", cats:["football","teamwear"], img:"assets/products/8e43b494768a2fae.webp", alt:"Blue football kit — jersey, shorts and socks set", sizes:APPAREL, custom:true,
         cap:"Full football kits — jersey, shorts and socks.",
         desc:"Complete football kits for teams and academies, with custom printing available for names, numbers and sponsors. One kit or a full squad — enquire for a quote."},
        {id:"volleyball-kits", name:"Volleyball Kits", cats:["volleyball","teamwear"], img:"assets/products/43b5cf6d3832cf48.webp", alt:"Volleyball players contesting the ball at the net", sizes:APPAREL, custom:true,
         cap:"Lightweight volleyball kits for teams and schools.",
         desc:"Volleyball kits for clubs, schools and academies, with custom colours and printing available. Tell us your team size and colours for a quote."},
        {id:"team-uniforms", name:"Team Uniforms", cats:["teamwear"], img:"assets/products/c1c45bce7d8e5ae8.webp", alt:"Grid of colourful team uniform sets in many colourways", sizes:APPAREL, custom:true,
         cap:"Uniform sets for clubs, schools and academies.",
         desc:"Team uniform sets in a wide range of colourways, ready to personalise with your badge and printing. Wholesale and individual orders both welcome."},
        {id:"school-shirts", name:"School Shirts", cats:["teamwear","sportswear"], img:"assets/products/e6e6ce27f332c7d3.webp", alt:"School students in matching sports shirts on a running track", sizes:APPAREL, custom:true,
         cap:"Sports shirts for schools and house teams.",
         desc:"School sports shirts for house teams, sports days and inter-school competitions — printed with your school name and house colours. Bulk school orders welcome."},
        {id:"sublimation-sportswear", name:"Sublimation Sportswear", cats:["sportswear"], img:"assets/products/a16680cbc5ee08a0.webp", alt:"Red sublimation sports jersey design shown from front and back", sizes:APPAREL, custom:true,
         cap:"Your own artwork, printed to order.",
         desc:"Sublimation sportswear with your design printed across the whole garment — colours and artwork become part of the fabric. Share your artwork or idea and the team will build the design with you."},
        {id:"custom-sports-shirts", name:"Custom Sports Shirts", cats:["sportswear"], img:"assets/products/e0ee1db3d7efc400.webp", alt:"Sports shirts and jerseys hanging on a rail in many colours", sizes:APPAREL, custom:true,
         cap:"Custom sports shirts for teams, schools and events.",
         desc:"Custom sports shirts for teams, school houses, academies and events — your colours and printing, made to order. Mixed sizes in one order are no problem."},
        {id:"sports-pants", name:"Sports Pants", cats:["sportswear"], img:"assets/products/217f1f69a008e82b.webp", alt:"Sports track pants in five colours worn by models", sizes:APPAREL,
         cap:"Track pants for training and team travel.",
         desc:"Sports pants and track bottoms for training, warm-ups and team travel. Comfortable fits in team-friendly colours — sizes confirmed on enquiry."},
        {id:"badminton-rackets", name:"Badminton Rackets", cats:["badminton"], img:"assets/products/7c1961750c872bac.webp", alt:"Badminton racket and shuttlecock on a white background",
         cap:"Rackets for casual and competitive play.",
         desc:"Badminton rackets for school, club and casual play. Enquire with your level and the team will confirm the rackets currently in stock and their prices."},
        {id:"badminton-shuttles", name:"Badminton Shuttles", cats:["badminton"], img:"assets/products/7123ab1f33cb3ffb.webp", alt:"Badminton racket with a feather shuttlecock on a dark background",
         cap:"Shuttlecocks for training and matches.",
         desc:"Badminton shuttlecocks for practice and match play. Available individually and in tubes — ask for current stock and pricing."},
        {id:"badminton-nets", name:"Badminton Nets", cats:["badminton"], img:"assets/products/0d75b4230a08d87c.webp", alt:"Badminton player lunging to return a shuttlecock over the net",
         cap:"Nets for courts, schools and home play.",
         desc:"Badminton nets for courts, schools and home setups. Send an enquiry and the team will confirm sizes in stock and the price."},
        {id:"metal-trophies", name:"Metal Trophies", cats:["accessories"], img:"assets/products/85e175ac6ec6d0a8.webp", alt:"Gold metal trophy cup on a plain background",
         cap:"Trophies for tournaments, schools and clubs.",
         desc:"Metal trophies for tournaments, school sports days and club awards. Tell us the event and quantity you need for a quote."},
        {id:"plastic-trophies", name:"Plastic Trophies", cats:["accessories"], img:"assets/products/a56d449dc0d3c66b.webp", alt:"Small gold and silver plastic trophy cups on black bases",
         cap:"Budget-friendly trophies for events and schools.",
         desc:"Plastic trophies that keep award ceremonies affordable — popular for school sports days, academies and local tournaments. Ask for sizes and quantities."},
        {id:"sports-socks", name:"Sports Socks", cats:["accessories","sportswear"], img:"assets/products/dcb86586f3c03206.webp", alt:"Pair of athletic sports socks with colour accents", sizes:APPAREL,
         cap:"Cushioned sports socks for training and matches.",
         desc:"Sports socks for training and match day, comfortable through long sessions. Available for individuals and in team quantities — ask what's in stock."},
        {id:"sports-caps", name:"Sports Caps", cats:["accessories"], img:"assets/products/a6758026f8a9e85b.webp", alt:"Red sports cap on a white background", custom:true,
         cap:"Caps for teams, umpires and sunny match days.",
         desc:"Sports caps for players, coaches and umpires — and for keeping the sun out on long match days. Custom logo printing available for team orders."},
        {id:"sports-accessories", name:"Sports Accessories", cats:["accessories"], img:"assets/products/5063041657b065a7.webp", alt:"Flat lay of sports accessories — cap, socks, gloves and more",
         cap:"Caps, socks and the finishing touches.",
         desc:"The finishing touches for match day — caps, sports socks and everyday accessories for players and teams. Ask what's in stock when you enquire."}
      ];
      PRODUCTS.push.apply(PRODUCTS, [{"id": "basketball-kits", "name": "Basketball Kits", "cats": ["teamwear"], "img": "assets/products/basketball-kits.svg", "alt": "Basketball Kits illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability.", "sizes": ["S", "M", "L", "XL", "XXL"], "custom": true}, {"id": "baseball-kits", "name": "Baseball Kits", "cats": ["teamwear"], "img": "assets/products/baseball-kits.svg", "alt": "Baseball Kits illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability.", "sizes": ["S", "M", "L", "XL", "XXL"], "custom": true}, {"id": "badminton-kits", "name": "Badminton Kits", "cats": ["badminton"], "img": "assets/products/badminton-kits.svg", "alt": "Badminton Kits illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability.", "sizes": ["S", "M", "L", "XL", "XXL"], "custom": true}, {"id": "tracksuits", "name": "Tracksuits", "cats": ["sportswear"], "img": "assets/products/tracksuits.svg", "alt": "Tracksuits illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability.", "sizes": ["S", "M", "L", "XL", "XXL"], "custom": true}, {"id": "jackets", "name": "Jackets", "cats": ["sportswear"], "img": "assets/products/jackets.svg", "alt": "Jackets illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability.", "sizes": ["S", "M", "L", "XL", "XXL"], "custom": true}, {"id": "coats", "name": "Coats", "cats": ["sportswear"], "img": "assets/products/coats.svg", "alt": "Coats illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability.", "sizes": ["S", "M", "L", "XL", "XXL"], "custom": true}, {"id": "basketballs", "name": "Basketballs", "cats": ["accessories"], "img": "assets/products/basketballs.svg", "alt": "Basketballs illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability."}, {"id": "volleyballs", "name": "Volleyballs", "cats": ["volleyball"], "img": "assets/products/volleyballs.svg", "alt": "Volleyballs illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability."}, {"id": "footballs", "name": "Footballs", "cats": ["football"], "img": "assets/products/footballs.svg", "alt": "Footballs illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability."}, {"id": "caps", "name": "Caps", "cats": ["accessories"], "img": "assets/products/caps.svg", "alt": "Caps illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability."}, {"id": "sports-shoes", "name": "Sports Shoes", "cats": ["accessories"], "img": "assets/products/sports-shoes.svg", "alt": "Sports Shoes illustrative concept", "cap": "Specifications and availability on request.", "desc": "Request a quote to confirm materials, colours and availability.", "sizes": ["S", "M", "L", "XL", "XXL"], "custom": true}]);
 PRODUCTS.forEach(function(p){if(p.cats.includes('teamwear') || p.custom && /shirt|jersey|kit|tracksuit|jacket|coat|sportswear/i.test(p.name)){if(!/cap|sock/i.test(p.name)){p.cap='Made to order with your own print artwork.';p.desc='Choose this garment type and provide your own artwork, colours and specifications. No fixed AR Sports print is supplied. Final design, sizes and quotation require confirmation.';}}});
 var CATS = [
        {key:"all", label:"All Products"},
        {key:"cricket", label:"Cricket"},
        {key:"football", label:"Football"},
        {key:"volleyball", label:"Volleyball"},
        {key:"badminton", label:"Badminton"},
        {key:"teamwear", label:"Teamwear"},
        {key:"sportswear", label:"Sportswear"},
        {key:"accessories", label:"Accessories"}
      ];
      var CAT_LABEL = {}; CATS.forEach(function(c){ CAT_LABEL[c.key]=c.label; });
      var CATEGORIES = [
        {key:"cricket", name:"Cricket", img:"assets/products/2a2761155db67266.webp", alt:"Batsman playing a shot during a cricket match", cls:"tall"},
        {key:"football", name:"Football", img:"assets/products/d7c892fe73a89642.webp", alt:"Football players celebrating together on the pitch", cls:""},
        {key:"volleyball", name:"Volleyball", img:"assets/products/d6359254e078bfb6.webp", alt:"Volleyball players jumping to block at the net", cls:""},
        {key:"badminton", name:"Badminton", img:"assets/products/0d75b4230a08d87c.webp", alt:"Badminton player mid-lunge returning a shuttlecock", cls:""},
        {key:"sportswear", name:"Sportswear", img:"assets/products/e0ee1db3d7efc400.webp", alt:"Colourful sportswear shirts hanging on a rail", cls:""},
        {key:"teamwear", name:"Custom Team Kits", img:"assets/products/90e5f87dbde37c20.webp", alt:"Cricket team lined up in matching custom kits", cls:"wide"},
        {key:"accessories", name:"Sports Accessories", img:"assets/products/5063041657b065a7.webp", alt:"Sports accessories including a cap, socks and gloves", cls:""}
      ];
      var COLLECTIONS = [
        {tag:"Explore", name:"New Arrivals", cap:"Explore kits and equipment.", img:"assets/products/7defe3bc80d2741b.webp", alt:"New sports jerseys hanging on wooden hangers", filter:"all", cls:"span7"},
        {tag:"Featured", name:"Cricket Gear", cap:"Explore bats, balls and cricket gear.", img:"assets/products/a59176355eeae126.webp", alt:"Cricket bat and ball resting on the grass", filter:"cricket", cls:"span5"},
        {tag:"Match Day", name:"Cricket Essentials", cap:"Bats, balls, pads, gloves and helmets — everything for the season.", img:"assets/products/ff6bd0877d97972a.webp", alt:"Full set of cricket batting equipment laid out flat", filter:"cricket", cls:"span5"},
        {tag:"Squad Goals", name:"Football Collection", cap:"Full kits and teamwear for football teams and academies.", img:"assets/products/f3592bdfd37db262.webp", alt:"Football team celebrating a goal together", filter:"football", cls:"span7"},
        {tag:"Made For You", name:"Custom Teamwear", cap:"Your colours, your crest, your names and numbers.", img:"assets/products/832d20859ed3e077.webp", alt:"Team standing together in matching custom uniforms", filter:"teamwear", cls:"span7"},
        {tag:"Train Hard", name:"Training Wear", cap:"Sportswear for the sessions that make match day.", img:"assets/products/c65c13fa75315eae.webp", alt:"Athlete exploding out of the starting blocks in training wear", filter:"sportswear", cls:"span5"}
      ];

      function byId(id){ for (var i=0;i<PRODUCTS.length;i++) if (PRODUCTS[i].id===id) return PRODUCTS[i]; return null; }
      function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

      /* ---------------- toast ---------------- */
      var toastEl = $("#toast"), toastTimer = null;
      function toast(html){
        toastEl.innerHTML = html;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 2600);
      }

      /* ---------------- marquee ---------------- */
      (function(){
        var words = ["Cricket","Football","Volleyball","Badminton","Custom Team Kits","Team Uniforms","Sublimation Printing","Wholesale Orders"];
        var html = words.map(function(w){ return "<span>"+w+" ///</span>"; }).join("");
        $("#marqueeTrack").innerHTML = html + html;
      })();

      /* ---------------- categories & collections ---------------- */
      $("#catGrid").innerHTML = CATEGORIES.map(function(c, i){
        return '<button type="button" class="cat-card rv '+c.cls+'" style="--d:'+(i%4*0.07)+'s" data-cat="'+c.key+'" aria-label="Explore '+esc(c.name)+'">' +
          '<img class="card-image" src="'+c.img+'" alt="'+esc(c.alt)+'" loading="lazy" decoding="async" />' +
          '<span class="veil"></span>' +
          '<span class="label"><h3>'+esc(c.name)+'</h3><span>Explore <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4 12h15m-6-7 7 7-7 7"/></svg></span></span></button>';
      }).join("");
      $("#colGrid").innerHTML = COLLECTIONS.map(function(c, i){
        return '<button type="button" class="col-card rv '+c.cls+'" style="--d:'+(i%2*0.08)+'s" data-colfilter="'+c.filter+'" aria-label="Explore the '+esc(c.name)+' collection">' +
          '<img class="card-image" src="'+c.img+'" alt="'+esc(c.alt)+'" loading="lazy" decoding="async" />' +
          '<span class="veil"></span>' +
          '<span class="label"><span class="tag">'+esc(c.tag)+'</span><h3>'+esc(c.name)+'</h3><p>'+esc(c.cap)+'</p>' +
          '<span class="btn light small">Explore Collection</span></span></button>';
      }).join("");

      /* ---------------- catalogue ---------------- */
      var activeFilter = "all";
      var tabsEl = $("#tabs"), gridEl = $("#prodGrid"), countEl = $("#prodCount");
      tabsEl.innerHTML = CATS.map(function(c){
        return '<button type="button" role="tab" aria-selected="'+(c.key==="all")+'" class="tab'+(c.key==="all"?" active":"")+'" data-filter="'+c.key+'">'+c.label+'</button>';
      }).join("");

      var wishlist = {}; /* id -> true */
      function heartSVG(active){
        return '<svg width="20" height="20" viewBox="0 0 24 24" fill="'+(active?"currentColor":"none")+'" stroke="currentColor" stroke-width="2.1"><path d="M12 20.7C6.4 17 3 13.6 3 9.7 3 7 5 5 7.5 5c1.7 0 3.4.9 4.5 2.4C13.1 5.9 14.8 5 16.5 5 19 5 21 7 21 9.7c0 3.9-3.4 7.3-9 11z"/></svg>';
      }
      function renderGrid(){
        var list = PRODUCTS.filter(function(p){ return activeFilter==="all" || p.cats.indexOf(activeFilter)>-1; });
        var query=$("#catalogSearch").value.trim().toLowerCase(); list=list.filter(p=>(p.name+" "+p.cap).toLowerCase().includes(query)); var sort=$("#catalogSort").value; if(sort!=="featured")list.sort((a,b)=>sort==="az"?a.name.localeCompare(b.name):b.name.localeCompare(a.name)); countEl.textContent = list.length + (list.length===1 ? " product" : " products");
        if (!list.length){
          gridEl.innerHTML = '<div class="empty"><h3>Nothing here yet</h3><p>No products in this category right now — try another category or send us an enquiry.</p></div>';
          return;
        }
        gridEl.innerHTML = list.map(function(p, i){
          return '<article class="card rv in" style="--d:'+(i%4*0.06)+'s">' +
            '<div class="media"><img class="card-image" src="'+p.img+'" alt="'+esc(p.alt)+'" loading="lazy" decoding="async" />' +
            '<span class="cat-tag">'+esc(CAT_LABEL[p.cats[0]])+'</span>' +
            '<button type="button" class="wish'+(wishlist[p.id]?" active":"")+'" data-wish="'+p.id+'" aria-label="'+(wishlist[p.id]?"Remove ":"Add ")+esc(p.name)+' '+(wishlist[p.id]?"from":"to")+' wishlist" aria-pressed="'+(!!wishlist[p.id])+'">'+heartSVG(!!wishlist[p.id])+'</button></div>' +
            '<div class="body"><h3>'+esc(p.name)+'</h3><p class="cap">'+esc(p.cap)+'</p>' +
            '<div class="price">Price: <em>On Request</em></div>' +
            '<div class="actions"><button type="button" class="btn small details" data-details="'+p.id+'">View Details</button>' +
            '<button type="button" class="add" data-add="'+p.id+'" aria-label="Add '+esc(p.name)+' to bag"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8A1.8 1.8 0 0 1 6.2 20.2L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg></button></div>' +
            '</div></article>';
        }).join("");
      }
      function setFilter(key, scroll){
        activeFilter = key;
        $$(".tab", tabsEl).forEach(function(t){ var on = t.dataset.filter===key; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
        renderGrid();
        if (scroll) document.getElementById("shop").scrollIntoView({behavior:"smooth"});
      }
      tabsEl.addEventListener("click", function(e){
        var t = e.target.closest("[data-filter]"); if (t) setFilter(t.dataset.filter, false);
      });
      document.addEventListener("click", function(e){
        var cf = e.target.closest("[data-nav-filter]");
        if (cf){ setFilter(cf.dataset.navFilter, true); closeNav(); return; }
        var cc = e.target.closest("[data-cat]");
        if (cc){ setFilter(cc.dataset.cat, true); return; }
        var col = e.target.closest("[data-colfilter]");
        if (col){ setFilter(col.dataset.colfilter, true); return; }
      });

      /* ---------------- dropdowns ---------------- */
      $$(".dropdown").forEach(function(dd){
        var key = dd.dataset.dropdown;
        dd.innerHTML = PRODUCTS.filter(function(p){ return p.cats.indexOf(key)>-1; }).map(function(p){
          return '<button type="button" data-details="'+p.id+'">'+esc(p.name)+'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12h15m-6-7 7 7-7 7"/></svg></button>';
        }).join("");
      });

      /* ---------------- bag & wishlist (saved on this device) ---------------- */
      var bag = []; /* {id, size, qty} */
      var LS_BAG = "ar-sports-bag-v1", LS_WISH = "ar-sports-wishlist-v1";
      function saveState(){
        try {
          localStorage.setItem(LS_BAG, JSON.stringify(bag));
          localStorage.setItem(LS_WISH, JSON.stringify(Object.keys(wishlist)));
        } catch (e) { /* storage unavailable — bag still works for this visit */ }
      }
      function loadState(){
        try {
          var b = JSON.parse(localStorage.getItem(LS_BAG) || "[]");
          if (Array.isArray(b)) bag = b.filter(function(it){
            return it && byId(it.id) && isFinite(+it.qty) && +it.qty >= 1;
          }).map(function(it){ return {id: it.id, size: String(it.size || "Standard"), qty: Math.floor(+it.qty), design:String(it.design||"")}; });
          var w = JSON.parse(localStorage.getItem(LS_WISH) || "[]");
          if (Array.isArray(w)) w.forEach(function(id){ if (byId(id)) wishlist[id] = true; });
        } catch (e) { /* start with an empty bag and wishlist */ }
      }
      var bagDrawer = $("#bagDrawer"), wishDrawer = $("#wishDrawer"), scrim = $("#scrimAll");
      function bagCount(){ return bag.reduce(function(n, it){ return n + it.qty; }, 0); }
      function updateBadges(){
        var bc = $("#bagBadge"), wc = $("#wishBadge");
        var n = bagCount(); bc.textContent = n; bc.hidden = n===0;
        var w = Object.keys(wishlist).length; wc.textContent = w; wc.hidden = w===0;
        $("#bagCountLabel").textContent = n ? "("+n+")" : "";
        $("#wishCountLabel").textContent = w ? "("+w+")" : "";
        var sum = $("#bagSummary");
        if (sum) sum.textContent = n ? (n + (n===1 ? " item" : " items") + " in your bag • Total: confirmed on enquiry (prices are on request)") : "";
      }
      function addToBag(id, size, qty){
        var p = byId(id); if (!p) return;
        if(p.sizes && !p.sizes.includes(size)){openProduct(id);return;} size = size || "Standard";
        qty = qty || 1;
        for (var i=0;i<bag.length;i++){
          if (bag[i].id===id && bag[i].size===size && (bag[i].design||"")===(arguments[3]||"")){ bag[i].qty += qty; renderBag(); updateBadges(); saveState(); toast("<b>"+esc(p.name)+"</b> added to your bag."); return; }
        }
        bag.push({id:id, size:size, qty:qty, design:arguments[3]||""});
        renderBag(); updateBadges(); saveState();
        toast("<b>"+esc(p.name)+"</b> added to your bag.");
      }
      function renderBag(){
        var box = $("#bagItems");
        if (!bag.length){
          box.innerHTML = '<div class="d-empty"><h4>Your bag is empty</h4><p>Add products from the catalogue and send them as one enquiry.</p></div>';
          return;
        }
        box.innerHTML = bag.map(function(it, i){
          var p = byId(it.id);
          return '<div class="d-item"><img src="'+p.img+'" alt="'+esc(p.alt)+'" />' +
            '<div class="info"><b>'+esc(p.name)+'</b><small>Size: '+esc(it.size)+' • Price on request</small>' +
            '<span class="qty"><button type="button" data-qty="'+i+'|-1" aria-label="Decrease quantity">−</button><span>'+it.qty+'</span><button type="button" data-qty="'+i+'|1" aria-label="Increase quantity">+</button></span></div>' +
            '<button type="button" class="remove" data-remove="'+i+'" aria-label="Remove '+esc(p.name)+' from bag"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h16M9 7V5h6v2m-8 0 1 13h8l1-13"/></svg></button></div>';
        }).join("");
      }
      function renderWish(){
        var box = $("#wishItems");
        var ids = Object.keys(wishlist);
        if (!ids.length){
          box.innerHTML = '<div class="d-empty"><h4>Nothing saved yet</h4><p>Tap the heart on any product to keep it here.</p></div>';
          return;
        }
        box.innerHTML = ids.map(function(id){
          var p = byId(id);
          return '<div class="d-item"><img src="'+p.img+'" alt="'+esc(p.alt)+'" />' +
            '<div class="info"><b>'+esc(p.name)+'</b><small>'+esc(CAT_LABEL[p.cats[0]])+' • Price on request</small>' +
            '<div style="margin-top:9px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn small" data-wish-add="'+id+'">Add to Bag</button>' +
            '<button type="button" class="btn outline small" data-details="'+id+'">View</button></div></div>' +
            '<button type="button" class="remove" data-wish-remove="'+id+'" aria-label="Remove '+esc(p.name)+' from wishlist"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>';
        }).join("");
      }
      function toggleWish(id){
        var p = byId(id);
        if (wishlist[id]){ delete wishlist[id]; toast("<b>"+esc(p.name)+"</b> removed from your wishlist."); }
        else { wishlist[id] = true; toast("<b>"+esc(p.name)+"</b> saved to your wishlist."); }
        renderGrid(); renderWish(); updateBadges(); saveState();
      }
      document.addEventListener("click", function(e){
        var add = e.target.closest("[data-add]"); if (add){ addToBag(add.dataset.add); return; }
        var w = e.target.closest("[data-wish]"); if (w){ toggleWish(w.dataset.wish); return; }
        var q = e.target.closest("[data-qty]");
        if (q){ var parts = q.dataset.qty.split("|"); var it = bag[+parts[0]]; if (it){ it.qty += (+parts[1]); if (it.qty<1) bag.splice(+parts[0],1); renderBag(); updateBadges(); saveState(); } return; }
        var r = e.target.closest("[data-remove]"); if (r){ bag.splice(+r.dataset.remove,1); renderBag(); updateBadges(); saveState(); return; }
        var wr = e.target.closest("[data-wish-remove]"); if (wr){ toggleWish(wr.dataset.wishRemove); return; }
        var wa = e.target.closest("[data-wish-add]"); if (wa){ addToBag(wa.dataset.wishAdd); return; }
        var d = e.target.closest("[data-details]"); if (d){ openProduct(d.dataset.details); return; }
      });
      function openDrawer(which){
        closeDrawers();
        (which==="bag" ? bagDrawer : wishDrawer).classList.add("open");
        scrim.classList.add("show");
        document.body.style.overflow = "hidden";
      }
      function closeDrawers(){
        bagDrawer.classList.remove("open"); wishDrawer.classList.remove("open");
        scrim.classList.remove("show");
        document.body.style.overflow = "";
      }
      $("#bagToggle").addEventListener("click", function(){ renderBag(); openDrawer("bag"); });
      $("#wishToggle").addEventListener("click", function(){ renderWish(); openDrawer("wish"); });
      scrim.addEventListener("click", closeDrawers);
      $$("[data-close-drawers]").forEach(function(b){ b.addEventListener("click", closeDrawers); });

      /* ---------------- product modal ---------------- */
      var modal = $("#productModal"), detailEl = $("#productDetail");
      var modalState = {id:null, size:null, qty:1};
      function openProduct(id){
        var p = byId(id); if (!p) return;
        modalState = {id:id, size: p.sizes ? "" : "Standard", qty:1};
        var check = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4 12.5 9.5 18 20 6.5"/></svg>';
        var sizeHTML = "";
        if (p.sizes){
          sizeHTML = '<div class="opt-label">Select Size</div><div class="chips" id="sizeChips">' +
            p.sizes.map(function(s){ return '<button type="button" class="chip'+(s===modalState.size?" sel":"")+'" data-size="'+esc(s)+'">'+esc(s)+'</button>'; }).join("") + '</div>';
        }
        detailEl.innerHTML =
          '<div class="media"><img src="'+p.img+'" alt="'+esc(p.alt)+'" /></div>' +
          '<div class="info"><span class="cat">'+esc(p.cats.map(function(c){return CAT_LABEL[c];}).join(" • "))+'</span>' +
          '<h3>'+esc(p.name)+'</h3>' +
          '<div class="price">Price: <em>On Request</em></div>' +
          '<p class="desc">'+esc(p.desc)+'</p>' + sizeHTML +
          '<div class="opt-label">Quantity</div><span class="qty-ctrl"><button type="button" id="modalQtyMinus" aria-label="Decrease quantity">−</button><span id="modalQtyVal">1</span><button type="button" id="modalQtyPlus" aria-label="Increase quantity">+</button></span>' +
          '<div class="mini-field"><label for="modalName">Your Name</label><input id="modalName" type="text" autocomplete="name" placeholder="e.g. Ahmed Raza" /></div>' +
          '<div class="mini-field"><label for="modalCustom">Custom Design / Logo Requirements</label><input id="modalCustom" type="text" placeholder="e.g. Team logo on chest, name + number on back" /></div>' +
          '<div class="mini-field"><label for="modalNotes">Additional Instructions</label><textarea id="modalNotes" placeholder="Anything else — delivery city, deadline, colours…"></textarea></div>' +
          '<ul class="meta-list">' +
          '<li>'+check+'<span>Colours and exact options confirmed on enquiry</span></li>' +
          (p.custom ? '<li>'+check+'<span>Custom logo, name and number printing available</span></li>' : '<li>'+check+'<span>Wholesale and individual orders welcome</span></li>') +
          '<li>'+check+'<span>Enquire on WhatsApp for price and availability</span></li></ul>' +
          '<div class="cta-row"><button type="button" class="btn" id="modalAdd">Add to Bag</button>' +
          '<button type="button" class="btn wa" id="modalEnquire">Enquire on WhatsApp</button></div>' +
          '</div>';
        modal.classList.add("open");
        document.body.style.overflow = "hidden";
        var chips = $("#sizeChips");
        if (chips) chips.addEventListener("click", function(e){
          var c = e.target.closest("[data-size]"); if (!c) return;
          modalState.size = c.dataset.size;
          $$(".chip", chips).forEach(function(x){ x.classList.toggle("sel", x===c); });
        });
        function setModalQty(d){
          modalState.qty = Math.max(1, Math.min(999, modalState.qty + d));
          var el = $("#modalQtyVal"); if (el) el.textContent = modalState.qty;
        }
        $("#modalQtyMinus").addEventListener("click", function(){ setModalQty(-1); });
        $("#modalQtyPlus").addEventListener("click", function(){ setModalQty(1); });
        $("#modalAdd").addEventListener("click", function(){ if(p.sizes && !modalState.size){toast("Please select a size.");return;} addToBag(modalState.id, modalState.size, modalState.qty, [$("#modalCustom").value,$("#modalNotes").value].filter(Boolean).join("; ")); closeModals(); renderBag(); openDrawer("bag"); });
        $("#modalEnquire").addEventListener("click", function(){
          if(p.sizes && !modalState.size){toast("Please select a size.");return;} var nm = $("#modalName").value.trim(), cu = $("#modalCustom").value.trim(), nt = $("#modalNotes").value.trim();
          var lines = ["Hello AR Sports! I'm interested in:", ""];
          if (nm) lines.push("Customer Name: " + nm);
          lines.push("• Product: " + p.name + " (" + p.cats.map(function(c){return CAT_LABEL[c];}).join(", ") + ")");
          lines.push("• Size: " + modalState.size);
          lines.push("• Quantity: " + modalState.qty);
          if (cu) lines.push("• Custom Design / Logo: " + cu);
          if (nt) lines.push("• Additional Instructions: " + nt);
          lines.push("", "Please share the price and availability. Thank you!");
          openEnquiry(lines.join("\n"));
        });
      }
      function closeModals(){
        $$(".modal").forEach(function(m){ m.classList.remove("open"); });
        document.body.style.overflow = "";
      }
      $$("[data-close-modal]").forEach(function(b){ b.addEventListener("click", closeModals); });
      $$(".modal").forEach(function(m){ m.addEventListener("click", function(e){ if (e.target===m) closeModals(); }); });
      document.addEventListener("keydown", function(e){ if (e.key==="Escape"){ closeModals(); closeDrawers(); closeNav(); } });

      /* ---------------- enquiry modal + copy ---------------- */
      var enquiryModal = $("#enquiryModal");
      var enquiryBase = "";
      function refreshEnquiryText(){
        var nm = $("#eq-name").value.trim(), cu = $("#eq-custom").value.trim(), nt = $("#eq-notes").value.trim();
        var extra = [];
        if (nm) extra.push("Customer Name: " + nm);
        if (cu) extra.push("Custom Design / Logo Requirements: " + cu);
        if (nt) extra.push("Additional Instructions: " + nt);
        $("#modalEnquiryText").value = extra.length ? enquiryBase + "\n\n" + extra.join("\n") : enquiryBase;
      }
      function openEnquiry(text){
        closeModals();
        enquiryBase = text;
        $("#eq-name").value = ""; $("#eq-custom").value = ""; $("#eq-notes").value = "";
        $("#modalEnquiryText").value = text;
        enquiryModal.classList.add("open");
        document.body.style.overflow = "hidden";
      }
      ["eq-name","eq-custom","eq-notes"].forEach(function(id){
        document.getElementById(id).addEventListener("input", refreshEnquiryText);
      });
      $$("[data-copy]").forEach(function(btn){
        btn.addEventListener("click", function(){
          var ta = document.getElementById(btn.dataset.copy);
          if (!ta) return;
          function done(){ toast("Copied — paste it into your WhatsApp chat with <b>AR Sports</b>."); }
          if (navigator.clipboard && navigator.clipboard.writeText){
            navigator.clipboard.writeText(ta.value).then(done, function(){ ta.select(); document.execCommand("copy"); done(); });
          } else { ta.select(); document.execCommand("copy"); done(); }
        });
      });
      $("#bagEnquire").addEventListener("click", function(){
        if (!bag.length){ toast("Your bag is empty — add a product first."); return; }
        var lines = bag.map(function(it){ var p = byId(it.id); return "• "+p.name+" — Size: "+it.size+" — Qty: "+it.qty+(it.design?"\nCustomization: "+it.design:""); });
        openEnquiry("Hello AR Sports! I'd like to enquire about these products:\n\n"+lines.join("\n")+"\n\nPlease share prices and availability. Thank you!");
      });

      /* ---------------- nav drawer & search ---------------- */
      var drawerNav = $("#drawerNav");
      function closeNav(){ drawerNav.classList.remove("open"); drawerNav.setAttribute("aria-hidden","true"); }
      $("#menuToggle").addEventListener("click", function(){ drawerNav.classList.add("open"); drawerNav.setAttribute("aria-hidden","false"); });
      $$("[data-close-nav]").forEach(function(el){ el.addEventListener("click", closeNav); });

      var searchPanel = $("#searchPanel"), searchInput = $("#searchInput"), searchResults = $("#searchResults");
      $("#searchToggle").addEventListener("click", function(){
        var open = searchPanel.classList.toggle("open");
        if (open) searchInput.focus();
      });
      $("#searchClose").addEventListener("click", function(){ searchPanel.classList.remove("open"); });
      searchInput.addEventListener("input", function(){
        var q = searchInput.value.trim().toLowerCase();
        if (!q){ searchResults.classList.remove("show"); searchResults.innerHTML = ""; return; }
        var hits = PRODUCTS.filter(function(p){ return p.name.toLowerCase().indexOf(q)>-1 || p.cap.toLowerCase().indexOf(q)>-1 || p.cats.join(" ").indexOf(q)>-1; }).slice(0,6);
        searchResults.innerHTML = hits.length ? hits.map(function(p){
          return '<button type="button" data-details="'+p.id+'"><img src="'+p.img+'" alt="" /><span>'+esc(p.name)+'</span><small>'+esc(CAT_LABEL[p.cats[0]])+'</small></button>';
        }).join("") : '<button type="button" disabled>No matches — try "bat", "kit" or "jersey".</button>';
        searchResults.classList.add("show");
      });

      /* ---------------- forms ---------------- */
      function validateForm(form){
        var ok = true, firstBad = null;
        $$(".field[data-req]", form).forEach(function(f){
          var input = $("input, select, textarea", f);
          var bad = !input.value || !input.value.trim();
          if (!bad && input.type === "tel"){
            /* a WhatsApp number needs at least 7 digits — catches typos and text */
            bad = input.value.replace(/\D/g, "").length < 7;
          }
          if (!bad && input.type === "number"){
            bad = !(+input.value >= 1);
          }
          f.classList.toggle("invalid", bad);
          if (bad){ ok = false; if (!firstBad) firstBad = input; }
        });
        if (firstBad) firstBad.focus();
        return ok;
      }
      $$("form .field input, form .field select, form .field textarea").forEach(function(inp){
        inp.addEventListener("input", function(){ var f = inp.closest(".field"); if (f) f.classList.remove("invalid"); });
      });
      $$("input[type=file]").forEach(function(inp){
        inp.addEventListener("change", function(){
          if(!inp.closest(".file-input"))return; var label = inp.closest(".file-input").querySelector("[data-file-label]");
          if (label) label.textContent = inp.files && inp.files.length ? inp.files[0].name : label.textContent;
        });
      });
      $("#kitForm").addEventListener("submit", function(e){
        e.preventDefault();
        if (!validateForm(e.target)) { toast("Please fill in the <b>highlighted fields</b> so we can prepare your request."); return; }
        var v = function(id){ return document.getElementById(id).value.trim(); };
        var lines = [
          "Hello AR Sports! I'd like to request a custom kit design.",
          "",
          "Name: " + v("kf-name"),
          "WhatsApp: " + v("kf-phone"),
          "Sport: " + v("kf-sport"),
          "Team Name: " + v("kf-team")
        ];
        if (v("kf-jname")) lines.push("Jersey Name: " + v("kf-jname"));
        if (v("kf-jnum")) lines.push("Jersey Number: " + v("kf-jnum"));
        lines.push("Size: " + (v("kf-size") || "Mixed team sizes"));
        lines.push("Quantity: " + v("kf-qty"));
        if (v("kf-colors")) lines.push("Preferred Colors: " + v("kf-colors"));
        var logo = document.getElementById("kf-logo"), ref = document.getElementById("kf-ref");
        if (logo.files && logo.files.length) lines.push("Team Logo: " + logo.files[0].name + " (I'll attach it in this chat)");
        if (ref.files && ref.files.length) lines.push("Design Reference: " + ref.files[0].name + " (I'll attach it in this chat)");
        if (v("kf-notes")) lines.push("Additional Requirements: " + v("kf-notes"));
        lines.push("", "Please share a design and price. Thank you!");
        $("#kitMessage").value = lines.join("\n");
        var panel = $("#kitPrepared");
        panel.classList.add("show");
        panel.scrollIntoView({behavior:"smooth", block:"center"});
      });
      $("#kitEdit").addEventListener("click", function(){
        $("#kitPrepared").classList.remove("show");
        document.getElementById("kitForm").scrollIntoView({behavior:"smooth", block:"center"});
      });
      $("#enquiryForm").addEventListener("submit", function(e){
        e.preventDefault();
        if (!validateForm(e.target)) { toast("Please fill in the <b>highlighted fields</b> first."); return; }
        var name = document.getElementById("ef-name").value.trim();
        var phone = document.getElementById("ef-phone").value.trim();
        var msg = document.getElementById("ef-msg").value.trim();
        $("#enquiryMessage").value = "Hello AR Sports!\n\nName: " + name + "\nWhatsApp: " + phone + "\n\n" + msg;
        var panel = $("#enquiryPrepared");
        panel.classList.add("show");
        panel.scrollIntoView({behavior:"smooth", block:"center"});
      });

      /* ---------------- reveal on scroll ---------------- */
      if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
        var io = new IntersectionObserver(function(entries){
          entries.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
        }, {threshold: 0.12});
        $$(".rv").forEach(function(el){ io.observe(el); });
      } else {
        $$(".rv").forEach(function(el){ el.classList.add("in"); });
      }

      /* ---------------- map (mounted only when the contact section nears the viewport) ---------------- */
      (function(){
        var frame = document.getElementById("mapFrame");
        var place = { label:"AR Sports Islamabad", locality:"Islamabad / Rawalpindi", country:"Pakistan", lat:33.5738546, lng:73.1052338 };
        function showFallback(){ if (frame) frame.classList.add("unavailable"); }
        var mounted = false;
        function mount(){
          if (mounted) return; mounted = true;
          try {
            if (window.MapHelpers && document.getElementById("map")){
              MapHelpers.mountPlaceListMap(document.getElementById("map"), { places:[place], rows:[] }, showFallback);
            } else { showFallback(); }
          } catch (err) { showFallback(); }
        }
        if ("IntersectionObserver" in window && frame){
          var mio = new IntersectionObserver(function(entries){
            entries.forEach(function(en){ if (en.isIntersecting){ mount(); mio.disconnect(); } });
          }, {rootMargin: "600px 0px"});
          mio.observe(frame);
        } else { mount(); }
      })();

      $("#catalogSearch").addEventListener("input",renderGrid); $("#catalogSort").addEventListener("change",renderGrid); window.ARShop={review:openEnquiry,products:PRODUCTS,add:addToBag}; loadState();
      renderGrid(); renderBag(); renderWish(); updateBadges();
    })();
    