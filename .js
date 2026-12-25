rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if request.auth != null;
      // Sirf Admin hi file upload ya delete kar sakta hai
      allow write: if request.auth != null
                   && request.auth.token.email == 'admin@streamvault.admin';
    }
  }
}