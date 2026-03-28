type ToastVariant = 'default' | 'destructive';

interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

export const useToast = () => {
  const toast = ({ title, description, variant = 'default' }: ToastOptions) => {
    // For now, use simple browser alerts or console
    // Later you can replace this with a real toast system

    if (variant === 'destructive') {
      console.error(title, description);
    } else {
      console.log(title, description);
    }

    // Example minimal UX:
    alert(`${title}${description ? '\n' + description : ''}`);
  };

  return { toast };
};
