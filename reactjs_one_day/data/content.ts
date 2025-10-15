import type { Topic } from '../types';

export const topics: Topic[] = [
  {
    id: 'variables',
    title: '1. Biến (Variables)',
    content: `
      <h3 class="text-xl font-semibold mb-2">Biến (Variables)</h3>
      <p class="mb-4">Trong JavaScript, chúng ta sử dụng <code>var</code>, <code>let</code>, và <code>const</code> để khai báo biến. <code>var</code> có phạm vi hàm (function-scoped), trong khi <code>let</code> và <code>const</code> có phạm vi khối (block-scoped). Thực hành hiện đại là tránh sử dụng <code>var</code> và ưu tiên <code>let</code> và <code>const</code>.</p>
      <ul class="list-disc list-inside mb-4">
        <li><strong>let</strong>: Dùng cho các biến có thể được gán lại giá trị.</li>
        <li><strong>const</strong>: Dùng cho các biến không nên được gán lại giá trị sau khi khai báo. Điều này áp dụng cho việc gán lại, không phải cho giá trị bên trong. Ví dụ, bạn không thể gán lại một mảng <code>const</code>, nhưng bạn có thể thay đổi nội dung của nó.</li>
      </ul>
      <h4 class="font-semibold mb-2">Ví dụ:</h4>
      <pre class="bg-gray-800 text-white p-4 rounded-md overflow-x-auto"><code>
let firstName = 'Asabeneh'; // có thể thay đổi
firstName = 'Eyob';

const PI = 3.14; // không thể thay đổi
// PI = 3.0; // Dòng này sẽ gây ra lỗi
      </code></pre>
    `,
  },
  {
    id: 'data-types',
    title: '2. Kiểu dữ liệu (Data Types)',
    content: `
      <h3 class="text-xl font-semibold mb-2">Kiểu dữ liệu</h3>
      <p class="mb-4">JavaScript có một số kiểu dữ liệu nguyên thủy và phức tạp.</p>
      <h4 class="font-semibold mb-2">Kiểu nguyên thủy (Primitive Types):</h4>
      <ul class="list-disc list-inside mb-4">
        <li><strong>String</strong>: Một chuỗi các ký tự. Ví dụ: "Xin chào".</li>
        <li><strong>Number</strong>: Số nguyên và số thực. Ví dụ: 100, 3.14.</li>
        <li><strong>Boolean</strong>: Biểu thị <code>true</code> hoặc <code>false</code>.</li>
        <li><strong>Undefined</strong>: Một biến đã được khai báo nhưng chưa được gán giá trị.</li>
        <li><strong>Null</strong>: Biểu thị sự vắng mặt có chủ ý của bất kỳ giá trị đối tượng nào.</li>
        <li><strong>Symbol</strong>: Một giá trị nguyên thủy duy nhất và bất biến.</li>
        <li><strong>BigInt</strong>: Dành cho các số nguyên có độ dài tùy ý.</li>
      </ul>
      <h4 class="font-semibold mb-2">Kiểu phức tạp (Complex Types - Objects):</h4>
      <ul class="list-disc list-inside mb-4">
        <li><strong>Object</strong>: Một tập hợp các cặp khóa-giá trị (key-value).</li>
        <li><strong>Array</strong>: Một loại đối tượng đặc biệt dùng để lưu trữ các bộ sưu tập giá trị có thứ tự.</li>
        <li><strong>Function</strong>: Một khối mã được thiết kế để thực hiện một tác vụ cụ thể.</li>
      </ul>
    `,
  },
  {
    id: 'arrays',
    title: '3. Mảng (Arrays)',
    content: `
      <h3 class="text-xl font-semibold mb-2">Mảng (Arrays)</h3>
      <p class="mb-4">Mảng là một tập hợp các giá trị thuộc các kiểu dữ liệu khác nhau, có thứ tự và có thể thay đổi (modifiable). Mảng cho phép lưu trữ các phần tử trùng lặp và các kiểu dữ liệu khác nhau.</p>
      
      <h4 class="font-semibold mb-2">Tạo một mảng:</h4>
      <pre class="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto"><code>
// Cách được khuyến nghị nhất
const numbers = [1, 2, 3, 4, 5];
const fruits = ['chuối', 'cam', 'xoài'];
      </code></pre>
      
      <h4 class="font-semibold mb-2">Các phương thức mảng phổ biến:</h4>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li><code>.length</code>: Trả về số lượng phần tử.</li>
        <li><code>.push(item)</code>: Thêm một phần tử vào cuối mảng.</li>
        <li><code>.pop()</code>: Xóa phần tử cuối cùng.</li>
        <li><code>.shift()</code>: Xóa phần tử đầu tiên.</li>
        <li><code>.unshift(item)</code>: Thêm một phần tử vào đầu mảng.</li>
        <li><code>.indexOf(item)</code>: Tìm chỉ mục đầu tiên của một phần tử (-1 nếu không tìm thấy).</li>
        <li><code>.slice(start, end)</code>: Trả về một bản sao nông của một phần của mảng.</li>
        <li><code>.splice(start, deleteCount, ...items)</code>: Thay đổi nội dung của một mảng bằng cách xóa hoặc thay thế các phần tử hiện có và/hoặc thêm các phần tử mới.</li>
      </ul>
    `,
  },
  {
    id: 'conditionals',
    title: '4. Câu lệnh điều kiện (Conditionals)',
    content: `
      <h3 class="text-xl font-semibold mb-2">Câu lệnh điều kiện</h3>
      <p class="mb-4">Câu lệnh điều kiện được sử dụng để thực hiện các hành động khác nhau dựa trên các điều kiện khác nhau.</p>
      
      <h4 class="font-semibold mb-2">if...else</h4>
      <pre class="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto"><code>
let num = 3;
if (num > 0) {
  console.log(\`\${num} là một số dương\`);
} else if (num < 0) {
  console.log(\`\${num} là một số âm\`);
} else {
  console.log(\`\${num} là số không\`);
}
      </code></pre>

      <h4 class="font-semibold mb-2">Toán tử ba ngôi (Ternary Operator)</h4>
      <p class="mb-2">Một cách viết tắt cho câu lệnh if-else.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto"><code>
let isRaining = true;
isRaining
  ? console.log('Bạn cần mang áo mưa.')
  : console.log('Không cần mang áo mưa.');
      </code></pre>
    `,
  },
  {
    id: 'loops',
    title: '5. Vòng lặp (Loops)',
    content: `
      <h3 class="text-xl font-semibold mb-2">Vòng lặp</h3>
      <p class="mb-4">Vòng lặp được sử dụng để thực thi lặp đi lặp lại một khối mã miễn là một điều kiện nhất định được đáp ứng.</p>
      
      <h4 class="font-semibold mb-2">Vòng lặp for</h4>
      <p class="mb-2">Sử dụng tốt nhất khi bạn biết số lần lặp.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto"><code>
const numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
      </code></pre>

      <h4 class="font-semibold mb-2">Vòng lặp for...of</h4>
      <p class="mb-2">Lặp qua các đối tượng có thể lặp (như Mảng, Chuỗi).</p>
      <pre class="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto"><code>
const fruits = ['táo', 'chuối', 'cherry'];
for (const fruit of fruits) {
  console.log(fruit.toUpperCase());
}
      </code></pre>

      <h4 class="font-semibold mb-2">Vòng lặp forEach</h4>
      <p class="mb-2">Một phương thức của mảng, thực thi một hàm được cung cấp một lần cho mỗi phần tử của mảng.</p>
      <pre class="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto"><code>
const countries = ['Phần Lan', 'Thụy Điển', 'Na Uy'];
countries.forEach((country, index) => {
  console.log(\`\${index}: \${country}\`);
});
      </code></pre>
    `,
  },
];
