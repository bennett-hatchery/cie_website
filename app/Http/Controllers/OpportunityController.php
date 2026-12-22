<?php

namespace App\Http\Controllers;

use App\Models\FundingOpportunity;
use App\Models\ExternalOpportunity;
use App\Models\JobOpening;
use App\Models\SiteContent;
use App\Services\BhimsInternshipsService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class OpportunityController extends Controller
{
    public function index(BhimsInternshipsService $bhimsInternships)
    {
        $fundingOpps = Cache::remember('opportunities.funding.v2', 600, fn() => FundingOpportunity::all()->values()->toArray());
        $extOpps     = Cache::remember('opportunities.external.v2', 600, fn() => ExternalOpportunity::all()->values()->toArray());
        $jobOpenings = $bhimsInternships->getMergedJobOpenings();
        $siteContents = SiteContentController::getAllAsMap();

        return Inertia::render('Opportunities', [
            'fundingOpps'  => $fundingOpps,
            'extOpps'      => $extOpps,
            'jobOpenings'  => $jobOpenings,
            'siteContents' => $siteContents,
        ]);
    }

    public function internal()
    {
        $fundingOpps = Cache::remember('opportunities.funding.v2', 600, fn() => FundingOpportunity::all()->values()->toArray());
        $siteContents = SiteContentController::getAllAsMap();

        return Inertia::render('InternalOpportunities', [
            'fundingOpps' => $fundingOpps,
            'siteContents' => $siteContents,
        ]);
    }

    public function internships(BhimsInternshipsService $bhimsInternships)
    {
        $jobOpenings = $bhimsInternships->getMergedJobOpenings();
        $siteContents = SiteContentController::getAllAsMap();

        return Inertia::render('Internships', [
            'jobOpenings' => $jobOpenings,
            'bhimsBaseUrl' => $bhimsInternships->getResolvedBaseUrl(),
            'siteContents' => $siteContents,
        ]);
    }

    public function external()
    {
        $extOpps = Cache::remember('opportunities.external.v2', 600, fn() => ExternalOpportunity::all()->values()->toArray());
        $siteContents = SiteContentController::getAllAsMap();

        return Inertia::render('ExternalOpportunities', [
            'extOpps'     => $extOpps,
            'siteContents' => $siteContents,
        ]);
    }

    // Funding Opportunities
    public function storeFunding(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'eligibility' => 'required|string',
            'deadline' => 'required|string|max:255',
            'amount' => 'required|string|max:255',
            'link' => 'required|string|max:255',
            'category' => 'required|string|max:255',
        ]);

        FundingOpportunity::create($validated);
        Cache::forget('opportunities.funding.v2');

        return redirect()->back()->with('success', 'Funding opportunity created successfully.');
    }

    public function updateFunding(Request $request, FundingOpportunity $fundingOpportunity)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'eligibility' => 'required|string',
            'deadline' => 'required|string|max:255',
            'amount' => 'required|string|max:255',
            'link' => 'required|string|max:255',
            'category' => 'required|string|max:255',
        ]);

        $fundingOpportunity->update($validated);
        Cache::forget('opportunities.funding.v2');

        return redirect()->back()->with('success', 'Funding opportunity updated successfully.');
    }

    public function destroyFunding(FundingOpportunity $fundingOpportunity)
    {
        $fundingOpportunity->delete();
        Cache::forget('opportunities.funding.v2');

        return redirect()->back()->with('success', 'Funding opportunity deleted successfully.');
    }

    // External Opportunities
    public function storeExternal(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'eligibility' => 'required|string',
            'deadline' => 'required|string|max:255',
            'description' => 'required|string',
            'amount' => 'required|string|max:255',
            'link' => 'required|string|max:255',
            'category' => 'required|string|max:255',
        ]);

        ExternalOpportunity::create($validated);
        Cache::forget('opportunities.external.v2');

        return redirect()->back()->with('success', 'External opportunity created successfully.');
    }

    public function updateExternal(Request $request, ExternalOpportunity $externalOpportunity)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'eligibility' => 'required|string',
            'deadline' => 'required|string|max:255',
            'description' => 'required|string',
            'amount' => 'required|string|max:255',
            'link' => 'required|string|max:255',
            'category' => 'required|string|max:255',
        ]);

        $externalOpportunity->update($validated);
        Cache::forget('opportunities.external.v2');

        return redirect()->back()->with('success', 'External opportunity updated successfully.');
    }

    public function destroyExternal(ExternalOpportunity $externalOpportunity)
    {
        $externalOpportunity->delete();
        Cache::forget('opportunities.external.v2');

        return redirect()->back()->with('success', 'External opportunity deleted successfully.');
    }

    // Job Openings
    public function storeJobOpening(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|string|max:50',
            'company' => 'nullable|string|max:255',
            'logo' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'duration' => 'nullable|string|max:255',
            'stipend' => 'nullable|string|max:255',
            'deadline' => 'nullable|string|max:255',
            'apply_link' => 'nullable|string',
            'description' => 'nullable|string',
        ]);

        JobOpening::create($validated);
        Cache::forget('opportunities.jobs.v1');

        return redirect()->back()->with('success', 'Job opening created successfully.');
    }

    public function updateJobOpening(Request $request, JobOpening $jobOpening)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|string|max:50',
            'company' => 'nullable|string|max:255',
            'logo' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'duration' => 'nullable|string|max:255',
            'stipend' => 'nullable|string|max:255',
            'deadline' => 'nullable|string|max:255',
            'apply_link' => 'nullable|string',
            'description' => 'nullable|string',
        ]);

        $jobOpening->update($validated);
        Cache::forget('opportunities.jobs.v1');

        return redirect()->back()->with('success', 'Job opening updated successfully.');
    }

    public function destroyJobOpening(JobOpening $jobOpening)
    {
        $jobOpening->delete();
        Cache::forget('opportunities.jobs.v1');

        return redirect()->back()->with('success', 'Job opening deleted successfully.');
    }
}
