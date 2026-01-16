//CHECK EMAIL


function handleSubmit()
{
  //Lấy giá trị của input email và chuyển sang chữ thường
    const emailValue = document.getElementById('email').value.toLocaleLowerCase ();

  // Lấy element của thẻ p có dữ liệu lỗi
    const errorEmail = document.getElementById('error__email');
    // Check điều kiện email
const checkEmail =
  /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
// console.log('check value email', emailValue);
// Dùng match để kiểm tra email vừa nhập
const check = emailValue.match(checkEmail);

// lấy phần chứa thông tin user
const sectionContent = document.querySelector('#infor .person__information');
console.log('check section', sectionContent);

// lấy element để kiểm soát submit, ẩn nút submit kji thành công
const submitControl = document.querySelector('.form__submit__email')
if  (check){
  // Nếu email đúng: Hiện thông tin, ẩn form nhập, xóa thông báo lỗi
  sectionContent.style.display = 'block';
  submitControl.style.display = 'none';
  errorEmail.innerHTML='';
// Nếu email sai: Hiển thị cảnh báo
} else {
  errorEmail.innerHTML = 'Vui lòng nhập đúng định dạng email';
  }
}


// function handleOnMouseOver(element){
//   const ViewMore = element.querySelector('.View__more');
//   ViewMore.style.display = 'inline-block';

// }
// function handleOnMouseOut(element){
//   const ViewMore = element.querySelector('.View__more');
//   ViewMore.style.display = 'none';
// }
// function handleViewMore(element){
//   const parentElement = element.closest('.parent');
//   const ViewMore = parentElement.querySelector('.View__more');
//   const LessMore = parentElement.querySelector('.Less__more');
//   ViewMore.style.display = 'none';
//   LessMore.style.display = 'block';
  
//   const sectionContent = parentElement.querySelectorAll('.content');
//   sectionContent.forEach(element => {
//     element.style.display = 'block';
//   })
  
// }

// ẨN HIỆN NỘI DUNG

// 1. Hàm hiển thị thêm nội dung
function handleViewMore(element) {
    const parentElement = element.closest('.parent');
    const viewMoreBtn = parentElement.querySelector('.View__more');
    const lessMoreBtn = parentElement.querySelector('.Less__more');
    viewMoreBtn.style.display = 'none';
    lessMoreBtn.style.display = 'inline-block';


    const sectionContent = parentElement.querySelectorAll('.content');

    // Hiện nội dung
    sectionContent.forEach(item => {
        item.style.display = 'grid';
        // Sửa lỗi nhảy layout grid nhảy về block
        if (!item.classList.contains('hobby__grid')){
          item.style.display = 'block';
        }
    });

    // Chuyển đổi trạng thái nút
    viewMoreBtn.style.display = 'none'; // Ẩn nút View More
    lessMoreBtn.style.display = 'inline-block'; // Hiện nút Less More
}

// 2. Hàm thu gọn nội dung
function handleLessMore(element) {
    const parentElement = element.closest('.parent');
    const viewMoreBtn = parentElement.querySelector('.View__more');
    const lessMoreBtn = parentElement.querySelector('.Less__more');
    const sectionContent = parentElement.querySelectorAll('.content');

    // Ẩn nội dung
    sectionContent.forEach(item => {
        item.style.display = 'none';
    });

    // Chuyển đổi trạng thái nút về ban đầu
    viewMoreBtn.style.display = 'inline-block'; // Hiện lại View More
    lessMoreBtn.style.display = 'none'; // Ẩn Less More
}

// 3. Sửa hàm Hover để không ghi đè khi đang hiển thị nội dung
function handleOnMouseOver(element) {
    const viewMoreBtn = element.querySelector('.View__more');
    const lessMoreBtn = element.querySelector('.Less__more');
    
    // Chỉ hiện View More nếu Less More đang ẩn (tức là chưa nhấn View More)
    if (lessMoreBtn.style.display !== 'inline-block' && lessMoreBtn.style.display !== 'block') {
        viewMoreBtn.style.display = 'inline-block';
    }
}

function handleOnMouseOut(element) {
    const viewMoreBtn = element.querySelector('.View__more');
    const lessMoreBtn = element.querySelector('.Less__more');
    
    // Nếu chưa nhấn View More thì mới ẩn nút khi di chuột ra ngoài
    if (lessMoreBtn.style.display !== 'inline-block' && lessMoreBtn.style.display !== 'block') {
        viewMoreBtn.style.display = 'none';
    }
}