<template>
  <section id="contact-us" class="contact-section w-full py-14 md:py-20">
    <div class="max-w-[1200px] mx-auto px-[15px] md:px-[32px] xl:px-[64px]">
      <!-- 标题 + 联系方式 -->
      <div class="contact-head">
        <h2 class="contact-title">Contact Us</h2>
        <div class="contact-links">
          <a class="contact-link" href="mailto:business@adsmarch.com">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            business@adsmarch.com
          </a>
          <a class="contact-link" href="tel:010-62956881">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9Z" />
            </svg>
            010-6295 6881
          </a>
        </div>
      </div>

      <!-- 表单卡片 -->
      <form class="contact-card" @submit.prevent="createDraft">
        <!-- 基本信息 -->
        <div class="fields-grid">
          <label class="field">
            <span class="field-label">Name <i>*</i></span>
            <input v-model="form.name" type="text" :class="{ invalid: errors.name }" @blur="validateField('name')" @input="errors.name && validateField('name')" />
            <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
          </label>
          <label class="field">
            <span class="field-label">Phone <i>*</i></span>
            <input v-model="form.phone" type="tel" :class="{ invalid: errors.phone }" @blur="validateField('phone')" @input="errors.phone && validateField('phone')" />
            <span v-if="errors.phone" class="field-error">{{ errors.phone }}</span>
          </label>
          <label class="field">
            <span class="field-label">Email <i>*</i></span>
            <input v-model="form.email" type="email" :class="{ invalid: errors.email }" @blur="validateField('email')" @input="errors.email && validateField('email')" />
            <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
          </label>
          <label class="field">
            <span class="field-label">Company <i>*</i></span>
            <input v-model="form.company" type="text" :class="{ invalid: errors.company }" @blur="validateField('company')" @input="errors.company && validateField('company')" />
            <span v-if="errors.company" class="field-error">{{ errors.company }}</span>
          </label>
          <label class="field">
            <span class="field-label">Job title <i>*</i></span>
            <input v-model="form.jobTitle" type="text" :class="{ invalid: errors.jobTitle }" @blur="validateField('jobTitle')" @input="errors.jobTitle && validateField('jobTitle')" />
            <span v-if="errors.jobTitle" class="field-error">{{ errors.jobTitle }}</span>
          </label>
          <label class="field">
            <span class="field-label">Product or website</span>
            <input v-model="form.product" type="text" />
          </label>
        </div>

        <hr class="divider" />

        <!-- Business model -->
        <fieldset class="group">
          <legend class="group-label">Business model</legend>
          <div class="chips">
            <label v-for="opt in businessModels" :key="opt" class="chip" :class="{ on: form.businessModel === opt }">
              <input v-model="form.businessModel" type="radio" name="business-model" :value="opt" />
              <span class="dot" aria-hidden="true"></span>
              {{ opt }}
            </label>
          </div>
        </fieldset>

        <hr class="divider" />

        <!-- Product category / Target markets -->
        <div class="fields-grid">
          <fieldset class="group">
            <legend class="group-label">Product category</legend>
            <div class="chips">
              <label v-for="opt in productCategories" :key="opt" class="chip" :class="{ on: form.productCategory === opt }">
                <input v-model="form.productCategory" type="radio" name="product-category" :value="opt" />
                <span class="dot" aria-hidden="true"></span>
                {{ opt }}
              </label>
            </div>
          </fieldset>
          <fieldset class="group">
            <legend class="group-label">Target markets</legend>
            <div class="chips">
              <label v-for="opt in targetMarkets" :key="opt" class="chip" :class="{ on: form.targetMarket === opt }">
                <input v-model="form.targetMarket" type="radio" name="target-market" :value="opt" />
                <span class="dot" aria-hidden="true"></span>
                {{ opt }}
              </label>
            </div>
          </fieldset>
        </div>

        <hr class="divider" />

        <!-- Project needs -->
        <fieldset class="group">
          <legend class="group-label">Project needs</legend>
          <div class="chips">
            <label v-for="opt in projectNeeds" :key="opt" class="chip" :class="{ on: form.projectNeed === opt }">
              <input v-model="form.projectNeed" type="radio" name="project-needs" :value="opt" />
              <span class="dot" aria-hidden="true"></span>
              {{ opt }}
            </label>
          </div>
        </fieldset>

        <hr class="divider" />

        <div class="submit-row">
          <button type="button" class="submit-btn" :disabled="submitting" @click="createDraft">
            {{ submitting ? 'Submitting…' : 'Create email draft' }}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </form>
    </div>

    <!-- 提交结果弹窗 -->
    <Teleport to="body">
      <Transition name="toast-fade">
        <div v-if="toastMessage" class="toast-mask" @click.self="closeToast">
          <div class="toast-panel">
            <span class="toast-icon" :class="toastType" aria-hidden="true">
              <svg v-if="toastType === 'success'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="m4 12.5 5 5L20 7" />
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 7v7m0 3.5v.5" />
                <circle cx="12" cy="12" r="9.5" />
              </svg>
            </span>
            <p class="toast-text">{{ toastMessage }}</p>
            <button type="button" class="toast-btn" @click="closeToast">OK</button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const { $pb } = useNuxtApp()

const businessModels = ['DTC store', 'Online marketplace', 'International trade', 'Other']
const productCategories = [
  'Consumer electronics',
  'Home',
  'Beauty',
  'Apparel',
  'Baby & maternity',
  'Sports & outdoors',
  'Other'
]
const targetMarkets = [
  'North America',
  'Europe',
  'Southeast Asia',
  'Japan & South Korea',
  'Middle East',
  'Latin America',
  'Other'
]
const projectNeeds = [
  'Website design & development',
  'Paid media',
  'TikTok Shop operations',
  'Social media management',
  'Affiliate marketing',
  'Email marketing',
  'Store operations',
  'Other'
]

const form = reactive({
  name: '',
  phone: '',
  email: '',
  company: '',
  jobTitle: '',
  product: '',
  businessModel: '',
  productCategory: '',
  targetMarket: '',
  projectNeed: ''
})

const submitting = ref(false)

// 必填项校验错误信息（输入框下方红色提示）
const errors = reactive({
  name: '',
  phone: '',
  email: '',
  company: '',
  jobTitle: ''
})

const requiredFields = ['name', 'phone', 'email', 'company', 'jobTitle']
const fieldLabels = { name: 'Name', phone: 'Phone', email: 'Email', company: 'Company', jobTitle: 'Job title' }

// 失焦时校验单个字段
const validateField = (key) => {
  const val = String(form[key] || '').trim()
  if (!val) {
    errors[key] = `${fieldLabels[key]} is required.`
    return false
  }
  if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    errors[key] = 'Please enter a valid email address.'
    return false
  }
  errors[key] = ''
  return true
}

const validateForm = () => requiredFields.map((key) => validateField(key)).every(Boolean)

// 提交结果弹窗
const toastType = ref('success')
const toastMessage = ref('')
const closeToast = () => {
  toastMessage.value = ''
}

// 提交表单到 PocketBase contact 集合
const createDraft = async () => {
  if (submitting.value) return
  if (!validateForm()) return
  submitting.value = true
  try {
    const record = await $pb.collection('contact').create({
      name: form.name,
      phone: form.phone,
      email: form.email,
      company: form.company,
      job_title: form.jobTitle,
      product_or_website: form.product,
      business_model: form.businessModel,
      product_category: form.productCategory,
      target_markets: form.targetMarket,
      project_needs: form.projectNeed
    })
    console.log('提交成功，服务器返回记录：', record)
    toastType.value = 'success'
    toastMessage.value = 'Thank you! Your enquiry has been submitted successfully. Our expert will contact you soon.'
    Object.keys(form).forEach((key) => {
      form[key] = ''
    })
  } catch (error) {
    toastType.value = 'error'
    toastMessage.value = `Submission failed: ${error.message || 'Unknown error'}`
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.contact-section {
  background:
    radial-gradient(ellipse at 86% 83%, #cddfff, transparent 52%),
    linear-gradient(110deg, #f6f4ff, #efecff);
}

/* 标题 + 联系方式 */
.contact-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 28px;
  margin-bottom: 34px;
}
.contact-title {
  font-size: clamp(30px, 3.6vw, 52px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.045em;
  color: #14152c;
  margin: 0;
}
.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 30px;
}
.contact-link {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: #505873;
  font-size: 16px;
  transition: color 0.2s;
}
.contact-link:hover {
  color: #5e40ec;
}
.contact-link svg {
  width: 19px;
  height: 19px;
  color: #5e40ec;
  flex-shrink: 0;
}

/* 表单卡片 */
.contact-card {
  background: #fff;
  border-radius: 26px;
  padding: clamp(22px, 3.4vw, 46px);
  box-shadow: 0 24px 60px #383b9f14;
}

/* 输入框两栏网格 */
.fields-grid {
  display: grid;
  grid-template-columns: 100%;
  gap: 22px 40px;
}
@media (min-width: 861px) {
  .fields-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.field {
  display: block;
}
.field-label {
  display: block;
  font-weight: 700;
  color: #14152c;
  margin-bottom: 9px;
  font-size: 15px;
}
.field-label i {
  font-style: normal;
  color: #5e40ec;
}
.field input {
  width: 100%;
  border: 1px solid #e6e8f4;
  background: #f7f8fd;
  border-radius: 10px;
  padding: 13px 15px;
  font-size: 15px;
  color: #14152c;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.field input::placeholder {
  color: #9aa1b8;
}
.field input:focus {
  border-color: #5e40ec;
  box-shadow: 0 0 0 3px #5e40ec1f;
  background: #fff;
}
.field input.invalid {
  border-color: #e04a3a;
  background: #fff;
}
.field input.invalid:focus {
  box-shadow: 0 0 0 3px #e04a3a1f;
}
.field-error {
  display: block;
  margin-top: 6px;
  font-size: 13px;
  color: #e04a3a;
}

.divider {
  border: none;
  border-top: 1px solid #eceef7;
  margin: 28px 0;
}

/* 选项分组 */
.group {
  border: none;
  padding: 0;
  margin: 0;
}
.group-label {
  font-weight: 700;
  color: #14152c;
  margin-bottom: 14px;
  font-size: 15px;
  padding: 0;
}

/* 胶囊选项 */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 11px;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #e6e8f4;
  border-radius: 40px;
  padding: 9px 17px;
  font-size: 14px;
  color: #505873;
  cursor: pointer;
  background: #fff;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
  user-select: none;
}
.chip:hover {
  border-color: #b9a8ff;
  color: #14152c;
}
.chip input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.chip .dot {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 1.5px solid #c3c7d9;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s;
}
.chip.on {
  border-color: #5e40ec;
  color: #5e40ec;
  background: #f4f0ff;
}
.chip.on .dot {
  border-color: #5e40ec;
  background: #5e40ec;
  box-shadow: inset 0 0 0 3px #fff;
}

/* 提交按钮 */
.submit-row {
  display: flex;
  justify-content: flex-end;
}
.submit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 40px;
  background: #5e40ec;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  padding: 15px 30px;
  cursor: pointer;
  transition: background 0.2s;
}
.submit-btn:hover {
  background: #4326d3;
}
.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
@media (max-width: 600px) {
  .submit-row {
    justify-content: stretch;
  }
  .submit-btn {
    width: 100%;
  }
  /* 手机端收紧胶囊尺寸，保证一行能放下两个选项 */
  .chips {
    gap: 8px;
  }
  .chip {
    gap: 6px;
    padding: 8px 13px;
    font-size: 13px;
  }
  .chip .dot {
    width: 13px;
    height: 13px;
  }
}

/* 提交结果弹窗 */
.toast-mask {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #11121899;
}
.toast-panel {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 20px;
  padding: 34px 30px 28px;
  text-align: center;
  box-shadow: 0 24px 60px #11121840;
}
.toast-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  margin-bottom: 18px;
}
.toast-icon svg {
  width: 28px;
  height: 28px;
}
.toast-icon.success {
  background: #edf9f0;
  color: #1fa84c;
}
.toast-icon.error {
  background: #fdf0ef;
  color: #e04a3a;
}
.toast-text {
  color: #3a4158;
  font-size: 15px;
  line-height: 1.7;
  margin: 0 0 22px;
}
.toast-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 130px;
  border-radius: 40px;
  background: #5e40ec;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  padding: 12px 28px;
  cursor: pointer;
  transition: background 0.2s;
}
.toast-btn:hover {
  background: #4326d3;
}
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.25s ease;
}
.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
}
</style>
