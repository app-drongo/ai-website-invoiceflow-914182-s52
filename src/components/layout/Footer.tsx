'use client';

import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'InvoiceFlow',
  brandDescription: 'Streamline your invoicing process with our modern, intuitive platform.',
  copyrightText: '© 2024 InvoiceFlow. All rights reserved.',

  // Contact Information
  email: 'support@invoiceflow.com',
  phone: '+1 (555) 123-4567',
  address: '123 Business Ave, Suite 100, San Francisco, CA 94105',

  // Legal Links
  privacyPolicyText: 'Privacy Policy',
  privacyPolicyHref: '/privacy',
  termsText: 'Terms of Service',
  termsHref: '/terms',
  supportText: 'Support',
  supportHref: '/support',

  // Social Links
  socialLinks: [
    { name: 'Twitter', href: '/twitter', text: 'Twitter' },
    { name: 'LinkedIn', href: '/linkedin', text: 'LinkedIn' },
    { name: 'GitHub', href: '/github', text: 'GitHub' },
  ],

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates and features delivered to your inbox.',
  newsletterButtonText: 'Subscribe',
  newsletterHref: '/newsletter',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  return (
    <footer id="footer" className="bg-muted/30 text-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-primary">
                <span data-editable="brandName">{config.brandName}</span>
              </h3>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              <span data-editable="brandDescription">{config.brandDescription}</span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="email">{config.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="phone">{config.phone}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span data-editable="address">{config.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
            <nav className="space-y-3">
              <Button
                variant="ghost"
                className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                onClick={() => handleLinkClick(config.privacyPolicyHref)}
                data-editable-href="privacyPolicyHref"
                data-href={config.privacyPolicyHref}
              >
                <span data-editable="privacyPolicyText">{config.privacyPolicyText}</span>
              </Button>
              <Button
                variant="ghost"
                className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                onClick={() => handleLinkClick(config.termsHref)}
                data-editable-href="termsHref"
                data-href={config.termsHref}
              >
                <span data-editable="termsText">{config.termsText}</span>
              </Button>
              <Button
                variant="ghost"
                className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                onClick={() => handleLinkClick(config.supportHref)}
                data-editable-href="supportHref"
                data-href={config.supportHref}
              >
                <span data-editable="supportText">{config.supportText}</span>
              </Button>
            </nav>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">
              <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
            </p>
            <Button
              onClick={() => handleLinkClick(config.newsletterHref)}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              data-editable-href="newsletterHref"
              data-href={config.newsletterHref}
            >
              <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyrightText">{config.copyrightText}</span>
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            {config.socialLinks.map((social, idx) => (
              <Button
                key={social.name}
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
                onClick={() => handleLinkClick(social.href)}
                data-editable-href={`socialLinks[${idx}].href`}
                data-href={social.href}
              >
                <span data-editable={`socialLinks[${idx}].text`}>{social.text}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
