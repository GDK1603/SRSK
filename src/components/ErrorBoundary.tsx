import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-[100dvh] w-screen items-center justify-center bg-[#170714] p-6 text-center text-[#FAF4EE]">
          <div className="max-w-md rounded-[6px] border border-[#D4AF37]/45 bg-[#2B1125] p-6 shadow-[0_24px_60px_rgba(6,1,6,0.7)]">
            <h1 className="font-editorial text-xl font-semibold text-[#F7E3A8]">
              Something went wrong
            </h1>
            <p className="mt-2 font-sans-editorial text-xs leading-relaxed text-[#FAF4EE]/82">
              Please reload the page to continue browsing Saikrishna Graphics &amp; Digital Offset.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 min-h-[44px] rounded-[4px] border border-[#F2C84A] bg-gradient-to-r from-[#D4AF37] to-[#C89B2B] px-5 font-sans-editorial text-xs font-semibold text-[#170714] hover:brightness-105"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
