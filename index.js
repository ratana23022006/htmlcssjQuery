// const { jsx } = require("react/jsx-runtime");

$(document).ready(function(){
    //ប្រើសម្រាប់ដាក់តម្លៃដែលមានតែមួយ
    // var items = [
    //     'Apple',
    //     'Google',
    //     'Meta',
    //     'Microsoft',
    //     'SpaceX',
    //     'Anmason',
    //     'Alphabet',
    //     'Samsung'
    // ];
    
    // get_menu();
    // function get_menu(){
    //     var txt = '';
    //     items.forEach( (e)=>{
    //         txt += `
    //             <li>
    //                 <a href="">${e}</a>
    //             </li>
    //         `;
    //     })
    //     console.log(txt);
    //     $('.menu').find('ul').html(txt);
    // }




    //ប្រើសម្រាប់ដាក់តម្លៃដែលមានច្រើន
    var items = [
        {
            "name":"Apple","color":"green","img":"img/1.jpg","img2":"img/01.jpeg",
            "sub":[
                    {"name":"Apple1","sub":["Apple1-1","Apple1-2","Apple1-3"]},
                    {"name":"Apple2","sub":["Apple2-1","Apple2-2","Apple2-3"]},
                    {"name":"Apple3","sub":["Apple3-1","Apple3-2","Apple3-3"]},
                ]
        },
        {
            "name":"Google","color":"yellow","img":"img/2.jpg","img2":"img/002.jpeg",
            "sub":[
                    {"name":"Google1","sub":["Google1-1","Google1-2","Google1-3"]},
                    {"name":"Google2","sub":["Google2-1","Google2-2","Google2-3"]},
                    {"name":"Google3","sub":["Google3-1","Google3-2","Google3-3"]},
                ]
        },
        {
            "name":"Meta","color":"red","img":"img/3.jpeg","img2":"img/03.webp",
            "sub":[
                    {"name":"Meta1","sub":["Meta1-1","Meta1-2","Meta1-3"]},
                    {"name":"Meta2","sub":["Meta1-1","Meta1-2","Meta1-3"]},
                    {"name":"Meta3","sub":["Meta1-1","Meta1-2","Meta1-3"]},
                ]
        },
        {
            "name":"Microsoft","color":"orange","img":"img/4.jpg","img2":"img/04.jpeg",
            "sub":[
                    {"name":"Microsoft1","sub":["Microsoft1-1","Microsoft1-2","Microsoft1-3"]},
                    {"name":"Microsoft2","sub":["Microsoft2-1","Microsoft2-2","Microsoft2-3"]},
                    {"name":"Microsoft3","sub":["Microsoft3-1","Microsoft3-2","Microsoft3-3"]},
                ]
        },
        {
            "name":"SpaceX","color":"Pink","img":"img/5.jpg","img2":"img/05.jpeg",
            "sub":[
                    {"name":"SpaceX1","sub":["SpaceX1-1","SpaceX1-2","SpaceX1-3"]},
                    {"name":"SpaceX2","sub":["SpaceX1-1","SpaceX1-2","SpaceX1-3"]},
                    {"name":"SpaceX3","sub":["SpaceX1-1","SpaceX1-2","SpaceX1-3"]},
                ]
        },
        {
            "name":"Apple","color":"green","img":"img/1.jpg","img2":"img/01.jpeg",
            "sub":[
                    {"name":"Apple1","sub":["Apple1-1","Apple1-2","Apple1-3"]},
                    {"name":"Apple2","sub":["Apple2-1","Apple2-2","Apple2-3"]},
                    {"name":"Apple3","sub":["Apple3-1","Apple3-2","Apple3-3"]},
                ]
        },
        {
            "name":"Google","color":"yellow","img":"img/2.jpg","img2":"img/002.jpeg",
            "sub":[
                    {"name":"Google1","sub":["Google1-1","Google1-2","Google1-3"]},
                    {"name":"Google2","sub":["Google2-1","Google2-2","Google2-3"]},
                    {"name":"Google3","sub":["Google3-1","Google3-2","Google3-3"]},
                ]
        },
        {
            "name":"Meta","color":"red","img":"img/3.jpeg","img2":"img/03.webp",
            "sub":[
                    {"name":"Meta1","sub":["Meta1-1","Meta1-2","Meta1-3"]},
                    {"name":"Meta2","sub":["Meta1-1","Meta1-2","Meta1-3"]},
                    {"name":"Meta3","sub":["Meta1-1","Meta1-2","Meta1-3"]},
                ]
        },
    ];


    get_menu();
    function get_menu(){
        var txt = '';
        items.forEach( (e)=>{
            var sub = e['sub'];
            var txt2 ='';
            sub.forEach( (e2)=>{
                var sub2 = e2['sub'];
                var txt3 ='';
                sub2.forEach((e3)=>{
                    txt3 += `
                        <li>
                            <a href="">${e3}</a>
                        </li>
                    `;
                });
                txt2 += `
                    <li>
                        <a href="">${e2['name']}</a>
                        <ul class="sub-menu-1">
                            ${txt3}
                        </ul>
                    </li>
                `;  
            })
            txt += `
                <li>
                    <a href="" style='color:${e['color']}'>${e['name']}</a>
                    <ul class="sub-menu">
                        ${txt2}
                    </ul>
                </li>
            `;
        })
        $('.menu').find('ul').append(txt);
    }
    // get_menu();
    // function get_menu(){
    //     var txt = '';
    //     items.forEach( (e)=>{
    //         txt += `
    //             <li>
    //                 <a href="" style='color:${e['color']}'>${e['name']}</a>
    //             </li>
    //         `;
    //     })
    //     console.log(txt);
    //     $('.menu').find('ul').html(txt);
    // }

    //popup
    var popup = '<div class="popup"></div>';
    //btnmenu
    $('#btnMenu').click(function(){
        $('.draw-menu').css({"left":"0"})
        $('body').append(popup);
        
    });
    $('body').on("click",".popup",function(){
        $(this).remove();
        $('.draw-menu').css({"left":"-250px"})
    });

    //draw-menu
    get_phone_menu();
    function get_phone_menu(){
        var txt ='';
        items.forEach( (e)=>{    
            txt += `
                <li>
                    <a href="">${e['name']}</a>
                </li>
            `;
        })
         $('.draw-menu').find('ul').html(txt);
    }
    //left-menu
    get_left_menu();
    function get_left_menu(){
        txt = '';
        items.forEach((e)=>{
            // var sub = e['sub'];
            // var txt2 ='';
            // sub.forEach((e2)=>{
            //     txt2 += `
            //         <li>
            //             <a href="">${e2['name']}</a>
            //         </li>
            //     `
            // })
            txt += `
                <li class='m1'>
                    <a>${e['name']} <i class="fa-solid fa-plus"></i></a>
                    
                </li>
            `;
        });
        $('.left-menu').find('.box ul').html(txt);
    }
    $('.left-menu').on('click','.box ul .m1',function(){
        var eThis = $(this);
        var i = eThis.index();
        var sub = items[i]['sub'];
        var txt ='';
        sub.forEach((e)=>{
            txt += `
                <li>
                    <a href="">${e['name']}</a>
                </li>
            `;
        })
        var sunMenu = `<ul class="sub-menu">${txt}</ul>`;
        if( eThis.find('.sub-menu').length == 0 ){
            eThis.append(sunMenu);
            eThis.find('i').removeClass("fa-plus");
            eThis.find('i').addClass("fa-minus");
        }else{
            if( eThis.find('.fa-minus').length>0 ){
                eThis.find('.sub-menu').slideUp();
                eThis.find('i').addClass("fa-plus");
                eThis.find('i').removeClass("fa-minus");
            }else{
                eThis.find('.sub-menu').slideDown();
                eThis.find('i').removeClass("fa-plus");
                eThis.find('i').addClass("fa-minus");
            }  
        }   
    })
    //overslide
    $('.slide-container').mouseover(function(){
        clearInterval(mySlide);
    })
    $('.slide-container').mouseleave(function(){
        mySlide = setInterval(function(){
        nextSlide();
    }, 2000);
    })

    //slide
    getSlide();
    var slide =$("body").find('.slide');
    var numslide = slide.length;//3
    var indSlide = 0;
    slide.hide();
    slide.eq(indSlide).show();

    setInterval(function () {element.innerHTML += "Hello"}, 2000);
    var mySlide = setInterval(function(){
        nextSlide();
    }, 2000);
    function nextSlide(){
        slide.eq(indSlide).hide(); 
        $('.pagination').find('li').eq(indSlide).removeClass('active');
        indSlide++;//0->1->2->3
        if(indSlide==numslide){//1 == ->1->2->3
            indSlide=0;
        }
        slide.eq(indSlide).show();
        $('.pagination').find('li').eq(indSlide).addClass('active');
    }


    $('.btnNext').click(function(){
        nextSlide();
    })
    $('.btnBack').click(function(){
        $(this).parent().find('li').eq(indSlide).removeClass('active');
        slide.eq(indSlide).hide();
        indSlide--;//0 -1 -2 -3
        if(indSlide<0){
            indSlide=numslide-1;//3-1=2 
        }
        
        slide.eq(indSlide).show();
        $(this).parent().find('li').eq(indSlide).addClass('active');
    });

    //imgslide
    function getSlide(){
        var txt = '';
        var txtLi ='';
        var x=0;
        var liActive="";
        items.forEach( (e,i) =>{
            x++;
             var liActive="";
            if(i==0){
                liActive='active';
            }
            txt += `
                <div class="slide">
                        <img src="${e['img']}" alt="">
                        <h1>${e['name']}</h1>
                        <div class="box1">
                            <span>${x}</span>/<span>${items.length}</span>
                        </div>
                    </div>
            `;
            txtLi += `<li class='${liActive}'>${x}</li>`;
        });
        $('.slide-container').find('.box').append(txt);
        $('.pagination').html(`<ul>${txtLi}</ul>`);
    }
    //pagination
    $('.pagination').on('click','ul li',function(){
         slide.eq(indSlide).hide();
         $(this).parent().find('li').eq(indSlide).removeClass('active');
         indSlide = $(this).index();
         slide.eq(indSlide).show();
         $(this).addClass('active');
    })

    //gallery-box
    getImgList();
    function getImgList(){
        var txt = '';
        items.forEach((e)=>{
            txt += `
                <div class="col-xl-3 item-box">
                    <div class="box">
                        <img src="${e['img2']}" alt="">
                        <h1>${e['name']}</h1>
                    </div>
                </div>
            `;
        });
        $('.gallery-box').find('.row').html(txt);
    }
    //viem img
    $('.gallery-box').on('click','.item-box .box',function(){
        var eThis = $(this);
        var img = eThis.find("img").attr("src");
        var frm = `
                <div class="popup2">
                    <div class="frm-viem-img">
                        <img src="${img}" alt="">
                        <i class="fa-solid fa-xmark btn-close-img"></i>
                    </div>
                </div>
            `;
            $('body').append(frm);
    });
    $('body').on("click",'.popup2 .btn-close-img', function(){
        $(this).parents('.popup2').remove();
    })

    //friend-box
    getFriend();
    function getFriend(){
        var txt = '';
        items.forEach((e)=>{
            txt += `
                <li>
                    <img src="${e['img2']}" alt="">
                    <span>${e['name']}</span>
                </li>
            `;
        })
        $('.friend-box').find('ul').append(txt);
    }

    //hide show friend
    $('.friend-box').on('click',"h1",function(){
        var parent = $(this).parent();
        if(parent.height()==350){
            parent.css({"height":"45px"});
        }else{
            parent.css({"height":"350px"});
        }

    })


    //add chat box
    $('.friend-box').on("click","ul li ",function(){
        var eThis = $(this);
        var id = eThis.index();


        var img = eThis.find("img").attr("src");
        var name = eThis.find("span").text();
        var chatBox = `
            <div class="chat-box" id='c${id}'>
                <div  class="chat-head">
                    <img src="${img}" alt="">
                    <span>${name}</span>
                    <i class="fa-solid fa-xmark btn-close-img btn-close"></i>
                </div>
            </div> 
        `;
        var num = $('.chat-container').find('#c'+id);
        var chatBox2 = $('.chat-container').find('.chat-box');
        if(num.length==0){
            $('.chat-container').append(chatBox);
            if(chatBox2.length==4){
                chatBox2.eq(0).remove();
            }
        }
        
    })
    // close-chat-box
    $('.chat-container').on("click",' .btn-close',function(){
       $(this).parents('.chat-box').remove();
    });


    //city
    var city1 = "Phnom Penh";
    var city2 = "Batdambang";
    var city = [
            {
                "name":"Phnom Penh",
                "district": [
                    {"name":"7Makara","commune":["7Makara1","7Makara2"]},
                    {"name":"Doun Penh","commune":["Doun Penh1","Doun Penh2"]},
                    {"name":"Toulkok","commune":["Toulkok1","Toulkok2"]},
                ]
            },
            {
                "name":"batdambang",
                "district": [
                    {"name":"moung","commune":["7Makara1","7Makara2"]},
                    {"name":"kear","commune":["Doun Penh1","Doun Penh2"]},
                    {"name":"tanak","commune":["Toulkok1","Toulkok2"]},
                ]
            },
            {
                "name":"Kampot",
                "district": [
                    {"name":"Kampot1","commune":["7Makara1","7Makara2"]},
                    {"name":"Kampot2","commune":["Doun Penh1","Doun Penh2"]},
                    {"name":"Kampot2","commune":["Toulkok1","Toulkok2"]},
                ]
            },
            {
                "name":"Siem Reab",
                "district": [
                    {"name":"Siem Reab1","commune":["7Makara1","7Makara2"]},
                    {"name":"Siem Reab2","commune":["Doun Penh1","Doun Penh2"]},
                    {"name":"Siem Peab3","commune":["Toulkok1","Toulkok2"]},
                ]
            }
        ];
        getCity();
        function getCity(){
            var txt = '<option value="-1">Select City</option>';
            city.forEach(( e , i)=>{
                txt += `
                    <option value="${i}">${e['name']}</option>
                `;
            });
            $('#txt-city').html(txt);
        }
        var city_ind;
        //get district
        $('#txt-city').change(function(){
            var i = $(this).val();
            city_ind = $(this).val();
            var dis = city[i]['district'];
            var txt = '<option value="-1">Select District</option>';
            dis.forEach(( e , i ) => {
                txt += `
                    <option value="${i}">${e['name']}</option>
                `;
            })
            $('#txt-district').html(txt);
        });
        //get commune
        $('#txt-district').change(function(){
            var i = $(this).val();
            var commune = city[0]['district'][i]['commune'];
            // var txt = '<option value="-1">Select District</option>';
            var txt = '';
            commune.forEach((e,i)=>{
                txt += `
                    <option value="${i}">${e}</option>
                `;
            })
            $('#txt-commune').html(txt);
        })

});