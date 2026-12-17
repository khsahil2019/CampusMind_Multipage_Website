# Institution directory — content and CMS model

The public page `institutions.html` is intentionally an empty directory until approved institution records exist.

## Required workflow

1. An authorised CampusMind/Rafts & Rivers administrator creates a draft profile.
2. The institution's official name, logo, website, module scope and profile copy are checked.
3. Written publication permission is attached to the record.
4. Product owner verifies module adoption and implementation stage.
5. An authorised publisher approves and publishes.
6. Profiles are reviewed on a defined schedule and can be unpublished if permission expires.

## Suggested record shape (illustrative schema only)

```json
{
  "institution_name": "APPROVED OFFICIAL NAME",
  "slug": "approved-institution-slug",
  "logo_url": "/approved-assets/institution-logo.svg",
  "institution_type": "university",
  "city": "City",
  "state": "State",
  "country": "Country",
  "official_website": "https://institution.example/",
  "short_profile": "Approved institutional description.",
  "partnership_status": "active_implementation",
  "modules_adopted": [
    {
      "module_id": "teaching-learning",
      "module_name": "Teaching & Learning",
      "scope": "Approved scope statement",
      "implementation_stage": "pilot",
      "start_date": "YYYY-MM-DD"
    }
  ],
  "departments_or_cohorts": [],
  "milestones": [],
  "approved_metrics": [],
  "testimonial": null,
  "publication_approval": {
    "approved": false,
    "approved_by": null,
    "approval_date": null,
    "evidence_reference": null
  },
  "last_reviewed": null,
  "featured": false
}
```

Do not publish a record while `publication_approval.approved` is false. The example above is a schema illustration, not a real institution.
