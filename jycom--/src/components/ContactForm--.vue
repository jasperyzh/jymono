<script setup lang="ts">
/**
 * ContactForm--
 * Description: A simple contact form using Vue 3 and Web3Forms for backend-less email submission.
 * Fallback: If API fails or key is missing, provides a mailto link.
 */
import { ref, computed } from "vue";

const accessKey = import.meta.env.PUBLIC_WEB3FORMS_KEY;
const emailTo = "jasper.yzh@gmail.com";

const formData = ref({
  name: "",
  email: "",
  message: "",
});

const status = ref<"idle" | "loading" | "success" | "error">("idle");
const errorMessage = ref("");

const isFormValid = computed(() => {
  return (
    formData.value.name.trim() !== "" &&
    formData.value.email.trim() !== "" &&
    formData.value.message.trim() !== ""
  );
});

const handleSubmit = async () => {
  if (!isFormValid.value) return;

  status.value = "loading";

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: formData.value.name,
        email: formData.value.email,
        message: formData.value.message,
        from_name: "JasperYong.com Contact Form",
        subject: `New Message from ${formData.value.name}`,
      }),
    });

    const result = await response.json();
    if (result.success) {
      status.value = "success";
      formData.value = { name: "", email: "", message: "" };
    } else {
      throw new Error(result.message || "Submission failed");
    }
  } catch (err: any) {
    console.error("Form Error:", err);
    status.value = "error";
    errorMessage.value = err.message || "Something went wrong.";
  }
};

const mailtoUrl = computed(() => {
  const subject = encodeURIComponent(
    `Contact from ${formData.value.name || "Website"}`,
  );
  const body = encodeURIComponent(formData.value.message);
  return `mailto:${emailTo}?subject=${subject}&body=${body}`;
});
</script>

<template>
  <div class="contact-form-- card--" data-variant="milk">
    <div v-if="status === 'success'" class="success-state">
      <h3 class="font-wendy">Thank You!</h3>
      <p>Your message has been sent successfully. I'll get back to you soon.</p>
      <button @click="status = 'idle'" class="btn--sm">Send another</button>
    </div>

    <form v-else @submit.prevent="handleSubmit">
      <h3 class="font-wendy mb-4">Send a Message</h3>

      <div class="field-group">
        <label for="name">Name</label>
        <input
          id="name"
          v-model="formData.name"
          type="text"
          placeholder="Your name"
          required
          :disabled="status === 'loading'"
        />
      </div>

      <div class="field-group">
        <label for="email">Email</label>
        <input
          id="email"
          v-model="formData.email"
          type="email"
          placeholder="your@email.com"
          required
          :disabled="status === 'loading'"
        />
      </div>

      <div class="field-group">
        <label for="message">Message</label>
        <textarea
          id="message"
          v-model="formData.message"
          rows="4"
          placeholder="How can I help?"
          required
          :disabled="status === 'loading'"
        ></textarea>
      </div>

      <div v-if="status === 'error'" class="error-msg">
        <p>{{ errorMessage }}</p>
        <a
          :href="mailtoUrl"
          class="btn--primary btn--sm block text-center no-underline"
        >
          Send via Email Instead
        </a>
      </div>

      <div class="actions mt-6">
        <button
          type="submit"
          class="w-full"
          :disabled="status === 'loading' || !isFormValid"
        >
          {{ status === "loading" ? "Sending..." : "Send Message" }}
        </button>
      </div>

      <p
        v-if="!accessKey && status !== 'error'"
        class="mt-4 text-xs opacity-50 italic"
      >
        Note: Web3Forms API key missing. Fallback to mailto available on error.
      </p>
    </form>
  </div>
</template>

<style scoped>
.contact-form-- {
  max-width: 500px;
  margin-inline: auto;
}

.field-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: bold;
  margin-bottom: 0.25rem;
  opacity: 0.8;
}

input,
textarea {
  width: 100%;
  padding: 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.5);
  font-family: inherit;
  font-size: var(--text-base);
  transition: border-color 0.2s;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: var(--color-blue);
}

.error-msg {
  background: rgba(220, 114, 90, 0.1);
  padding: 1rem;
  border-radius: 0.5rem;
  margin-block: 1rem;
}

.error-msg p {
  color: var(--color-red);
  font-size: var(--text-sm);
  margin-bottom: 0.5rem;
}

.success-state {
  text-align: center;
  padding-block: 2rem;
}
</style>
