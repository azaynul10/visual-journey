import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ProjectsGrid from '../ProjectsGrid';

function renderWithRouter(ui) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('ProjectsGrid', () => {
  it('renders the section heading', () => {
    renderWithRouter(<ProjectsGrid />);
    expect(
      screen.getByRole('heading', { name: 'Featured Engineering' })
    ).toBeInTheDocument();
  });

  it('renders the 3 featured project cards', () => {
    renderWithRouter(<ProjectsGrid />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3);
    expect(screen.getByText('Kube-AutoFix: Autonomous K8s Debugging Agent')).toBeInTheDocument();
    expect(screen.getByText('SplitShare — Backend and Observability Engineering')).toBeInTheDocument();
    expect(screen.getByText('Multimodal Fall Detection')).toBeInTheDocument();
  });

  it('features Kube-AutoFix first', () => {
    renderWithRouter(<ProjectsGrid />);
    expect(screen.getAllByRole('heading', { level: 3 })[0]).toHaveTextContent(
      'Kube-AutoFix: Autonomous K8s Debugging Agent'
    );
  });

  it('features SplitShare once as an academic project with one case-study link', () => {
    renderWithRouter(<ProjectsGrid />);
    const title = 'SplitShare — Backend and Observability Engineering';
    expect(screen.getAllByRole('heading', { name: title, level: 3 })).toHaveLength(1);
    expect(screen.getByText('Academic project with independent reliability extensions')).toBeInTheDocument();

    const caseStudyLinks = screen.getAllByRole('link', { name: `Read more about ${title}` });
    expect(caseStudyLinks).toHaveLength(1);
    expect(caseStudyLinks[0]).toHaveAttribute('href', '/projects/splitshare-backend-observability');

    const repositoryLinks = screen.getAllByRole('link', { name: `View ${title} on GitHub` });
    expect(repositoryLinks).toHaveLength(1);
    expect(repositoryLinks[0]).toHaveAttribute('href', 'https://github.com/azaynul10/split-share');
  });

  it('renders tech stack info for each featured project', () => {
    renderWithRouter(<ProjectsGrid />);
    expect(screen.getByText('OpenAI Codex, Kubernetes, Databricks, MLflow')).toBeInTheDocument();
    expect(screen.getByText('Python, Django, Flask, MariaDB/MySQL, OpenTelemetry')).toBeInTheDocument();
    expect(screen.getByText('PyTorch, Computer Vision')).toBeInTheDocument();
  });

  it('renders "Read More" links only for projects with internalPath', () => {
    renderWithRouter(<ProjectsGrid />);
    const readMoreLinks = screen.getAllByText('Read More');
    // Kube-AutoFix and SplitShare have internalPath
    expect(readMoreLinks).toHaveLength(2);
  });

  it('renders GitHub links for all featured projects', () => {
    renderWithRouter(<ProjectsGrid />);
    const githubLinks = screen.getAllByText('GitHub');
    expect(githubLinks).toHaveLength(3);
  });

  it('links to the remaining project pages in a compact row', () => {
    renderWithRouter(<ProjectsGrid />);
    expect(screen.getByRole('link', { name: 'Transnational AQMS via IoT' })).toHaveAttribute(
      'href', '/projects/transnational-air-quality-ai-agent'
    );
    expect(screen.getByRole('link', { name: 'IAN: Intelligent Accessibility Navigator' })).toHaveAttribute(
      'href', '/projects/intelligent-accessibility-navigator'
    );
    expect(screen.getByRole('link', { name: 'MLflow Agent Observability on Databricks' })).toHaveAttribute(
      'href', '/projects/mlflow-agent-observability-databricks'
    );
    expect(screen.getByRole('link', { name: /All repositories/ })).toHaveAttribute(
      'href', 'https://github.com/azaynul10?tab=repositories'
    );
  });

  it('sets correct external link attributes on GitHub links', () => {
    renderWithRouter(<ProjectsGrid />);
    const githubLinks = screen.getAllByText('GitHub');
    githubLinks.forEach((link) => {
      expect(link.closest('a')).toHaveAttribute('target', '_blank');
      expect(link.closest('a')).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('renders accessible aria-labels for read more links', () => {
    renderWithRouter(<ProjectsGrid />);
    expect(
      screen.getByLabelText('Read more about Kube-AutoFix: Autonomous K8s Debugging Agent')
    ).toBeInTheDocument();
  });

  it('renders accessible aria-labels for GitHub links', () => {
    renderWithRouter(<ProjectsGrid />);
    expect(
      screen.getByLabelText('View Kube-AutoFix: Autonomous K8s Debugging Agent on GitHub')
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText('View Multimodal Fall Detection on GitHub')
    ).toBeInTheDocument();
  });

  it('has correct section landmark with aria-labelledby', () => {
    renderWithRouter(<ProjectsGrid />);
    const section = screen.getByRole('region', { name: 'Featured Engineering' });
    expect(section).toBeInTheDocument();
  });
});
